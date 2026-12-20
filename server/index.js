import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { SUBSCRIPTION_PLANS } from '../src/data/campaignData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_PATH = path.join(DATA_DIR, 'orders.db');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const MERCHANT_UPI_ID = 'tiwarisagar049@okicici';
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 3001;
const MAX_BODY_BYTES = 64 * 1024;

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');
db.exec(`
  CREATE TABLE IF NOT EXISTS Bottle_Order_list (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    booking_ref TEXT UNIQUE NOT NULL,
    brand_name TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    category TEXT NOT NULL,
    distribution_zones TEXT NOT NULL,
    plan_id TEXT NOT NULL DEFAULT 'full-wrap',
    plan_name TEXT NOT NULL DEFAULT 'Whole Bottle Plan (Whole bottle)',
    bottles INTEGER NOT NULL,
    rate_per_bottle INTEGER NOT NULL,
    total_payable INTEGER NOT NULL,
    offer_headline TEXT,
    qr_target TEXT,
    merchant_upi_id TEXT NOT NULL,
    payee_upi_id TEXT NOT NULL,
    transaction_id TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

const existingColumns = new Set(
  db.prepare('PRAGMA table_info(Bottle_Order_list)').all().map((c) => c.name)
);
if (!existingColumns.has('plan_id')) {
  db.exec("ALTER TABLE Bottle_Order_list ADD COLUMN plan_id TEXT NOT NULL DEFAULT 'full-wrap';");
}
if (!existingColumns.has('plan_name')) {
  db.exec("ALTER TABLE Bottle_Order_list ADD COLUMN plan_name TEXT NOT NULL DEFAULT 'Whole Bottle Plan (Whole bottle)';");
}

const insertOrderStmt = db.prepare(`
  INSERT INTO Bottle_Order_list (
    booking_ref,
    brand_name,
    contact_name,
    phone,
    email,
    category,
    distribution_zones,
    plan_id,
    plan_name,
    bottles,
    rate_per_bottle,
    total_payable,
    offer_headline,
    qr_target,
    merchant_upi_id,
    payee_upi_id,
    transaction_id
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const listOrdersStmt = db.prepare(`
  SELECT
    id,
    booking_ref,
    brand_name,
    contact_name,
    phone,
    email,
    category,
    distribution_zones,
    plan_id,
    plan_name,
    bottles,
    rate_per_bottle,
    total_payable,
    offer_headline,
    qr_target,
    merchant_upi_id,
    payee_upi_id,
    transaction_id,
    created_at
  FROM Bottle_Order_list
  ORDER BY id DESC
`);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

function validateOrder(data) {
  const brandName = typeof data.brandName === 'string' ? data.brandName.trim() : '';
  const contactName = typeof data.contactName === 'string' ? data.contactName.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const category = typeof data.category === 'string' ? data.category.trim() : '';
  const zones = Array.isArray(data.selectedZones)
    ? data.selectedZones.map((z) => String(z).trim()).filter(Boolean)
    : [];
  const planId = typeof data.planId === 'string' ? data.planId.trim() : '';
  const selectedPlan = SUBSCRIPTION_PLANS.find((p) => p.id === planId);
  const bottles = Number(data.bottles);
  const offerHeadline = typeof data.offerHeadline === 'string' ? data.offerHeadline.trim() : '';
  const qrTarget = typeof data.qrTarget === 'string' ? data.qrTarget.trim() : '';
  const payeeUpiId = typeof data.payeeUpiId === 'string' ? data.payeeUpiId.trim() : '';
  const transactionId = typeof data.transactionId === 'string' ? data.transactionId.trim() : '';

  if (!brandName) return { error: 'Brand name is required.' };
  if (!contactName) return { error: 'Contact person name is required.' };
  if (!phone) return { error: 'Phone number is required.' };
  if (!email || !email.includes('@')) return { error: 'A valid email address is required.' };
  if (!category) return { error: 'Business category is required.' };
  if (zones.length === 0) return { error: 'Select at least one distribution zone.' };
  if (!selectedPlan) return { error: 'Please select a valid printing subscription plan.' };
  if (!Number.isInteger(bottles) || bottles < 100) {
    return { error: 'Bottle quantity must be an integer of at least 100.' };
  }
  if (!payeeUpiId) return { error: 'UPI ID of payee is required.' };
  if (!transactionId) return { error: 'Transaction ID of payee is required.' };

  return {
    value: {
      brandName,
      contactName,
      phone,
      email,
      category,
      distributionZones: zones.join(', '),
      planId: selectedPlan.id,
      planName: `${selectedPlan.name} (${selectedPlan.coverage})`,
      bottles,
      ratePerBottle: selectedPlan.rate,
      totalPayable: bottles * selectedPlan.rate,
      offerHeadline,
      qrTarget,
      merchantUpiId: MERCHANT_UPI_ID,
      payeeUpiId,
      transactionId,
    },
  };
}

function generateBookingRef() {
  return `FWA-LKO-${crypto.randomInt(100000, 1000000)}`;
}

function serveStatic(reqPath, res) {
  if (!fs.existsSync(DIST_DIR)) {
    sendJson(res, 404, { error: 'Frontend build not found. Run npm run build or use Vite dev server.' });
    return;
  }

  const cleanPath = reqPath === '/' ? '/index.html' : reqPath;
  const resolved = path.resolve(DIST_DIR, `.${cleanPath}`);
  if (!resolved.startsWith(DIST_DIR + path.sep) && resolved !== path.join(DIST_DIR, 'index.html')) {
    sendJson(res, 403, { error: 'Forbidden' });
    return;
  }

  const filePath = fs.existsSync(resolved) && fs.statSync(resolved).isFile()
    ? resolved
    : path.join(DIST_DIR, 'index.html');

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    sendJson(res, 200, { ok: true, dbPath: DB_PATH, table: 'Bottle_Order_list' });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/api/orders') {
    const orders = listOrdersStmt.all();
    sendJson(res, 200, { orders });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/orders') {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      if (err.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { error: 'Request payload too large.' });
        return;
      }
      sendJson(res, 400, { error: 'Invalid JSON request body.' });
      return;
    }

    const { value, error } = validateOrder(body);
    if (error) {
      sendJson(res, 400, { error });
      return;
    }

    let bookingRef = '';
    let result = null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      bookingRef = generateBookingRef();
      try {
        result = insertOrderStmt.run(
          bookingRef,
          value.brandName,
          value.contactName,
          value.phone,
          value.email,
          value.category,
          value.distributionZones,
          value.planId,
          value.planName,
          value.bottles,
          value.ratePerBottle,
          value.totalPayable,
          value.offerHeadline,
          value.qrTarget,
          value.merchantUpiId,
          value.payeeUpiId,
          value.transactionId
        );
        break;
      } catch (err) {
        if (!String(err.message || '').includes('UNIQUE')) {
          console.error('Database insert error:', err);
          sendJson(res, 500, { error: 'Failed to save order to database.' });
          return;
        }
      }
    }

    if (!result) {
      sendJson(res, 500, { error: 'Could not generate a unique booking reference.' });
      return;
    }

    sendJson(res, 201, {
      id: Number(result.lastInsertRowid),
      bookingRef,
      planId: value.planId,
      planName: value.planName,
      totalPayable: value.totalPayable,
      ratePerBottle: value.ratePerBottle,
      merchantUpiId: value.merchantUpiId,
    });
    return;
  }

  if (url.pathname.startsWith('/api/')) {
    sendJson(res, 404, { error: 'API route not found.' });
    return;
  }

  serveStatic(url.pathname, res);
});

server.listen(PORT, HOST, () => {
  console.log(`FWA SQLite API server running at http://${HOST}:${PORT}`);
  console.log(`Database ready: ${DB_PATH} (table: Bottle_Order_list)`);
});

process.on('SIGINT', () => {
  db.close();
  server.close(() => process.exit(0));
});
