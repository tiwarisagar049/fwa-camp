import { SUBSCRIPTION_PLANS } from '../src/data/campaignData.js';

const MERCHANT_UPI_ID = 'tiwarisagar049@okicici';
const MAX_BODY_BYTES = 64 * 1024;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

async function readJsonBody(request) {
  const raw = await request.text();
  const byteLength = new TextEncoder().encode(raw).length;
  if (byteLength > MAX_BODY_BYTES) {
    throw new Error('PAYLOAD_TOO_LARGE');
  }
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    throw new Error('INVALID_JSON');
  }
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
  const random = new Uint32Array(1);
  crypto.getRandomValues(random);
  const code = 100000 + (random[0] % 900000);
  return `FWA-LKO-${code}`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/api/health') {
      return jsonResponse({ ok: true, binding: 'DB', table: 'Bottle_Order_list' });
    }

    if (request.method === 'GET' && url.pathname === '/api/orders') {
      try {
        const { results } = await env.DB.prepare(`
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
        `).all();
        return jsonResponse({ orders: results || [] });
      } catch (err) {
        console.error('Database query error:', err);
        return jsonResponse({ error: 'Failed to load orders from database.' }, 500);
      }
    }

    if (request.method === 'POST' && url.pathname === '/api/orders') {
      let body;
      try {
        body = await readJsonBody(request);
      } catch (err) {
        if (err.message === 'PAYLOAD_TOO_LARGE') {
          return jsonResponse({ error: 'Request payload too large.' }, 413);
        }
        return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
      }

      const { value, error } = validateOrder(body);
      if (error) {
        return jsonResponse({ error }, 400);
      }

      let bookingRef = '';
      let result = null;
      const insertStmt = env.DB.prepare(`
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

      for (let attempt = 0; attempt < 5; attempt += 1) {
        bookingRef = generateBookingRef();
        try {
          result = await insertStmt
            .bind(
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
            )
            .run();
          break;
        } catch (err) {
          if (!String(err.message || '').includes('UNIQUE')) {
            console.error('Database insert error:', err);
            return jsonResponse({ error: 'Failed to save order to database.' }, 500);
          }
        }
      }

      if (!result) {
        return jsonResponse({ error: 'Could not generate a unique booking reference.' }, 500);
      }

      return jsonResponse(
        {
          id: Number(result.meta?.last_row_id ?? 0),
          bookingRef,
          planId: value.planId,
          planName: value.planName,
          totalPayable: value.totalPayable,
          ratePerBottle: value.ratePerBottle,
          merchantUpiId: value.merchantUpiId,
        },
        201
      );
    }

    if (url.pathname.startsWith('/api/')) {
      return jsonResponse({ error: 'API route not found.' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
