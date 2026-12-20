import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Copy,
  Check,
  Download,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SUBSCRIPTION_PLANS, PEAK_ZONES, INDUSTRY_BENEFITS } from '../data/campaignData';

const MERCHANT_UPI_ID = 'tiwarisagar049@okicici';

export default function OrderFormSection({
  selectedPlan,
  onSelectPlan,
  bottles,
  onBottlesChange,
  brandName,
  onBrandNameChange,
  offerHeadline,
  onOfferHeadlineChange,
}) {
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(INDUSTRY_BENEFITS[0].label);
  const [selectedZones, setSelectedZones] = useState([PEAK_ZONES[0].name]);
  const [qrTarget, setQrTarget] = useState('');

  const [payeeUpiId, setPayeeUpiId] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const ratePerBottle = selectedPlan.rate;
  const totalPayable = bottles * ratePerBottle;

  const toggleZone = (zoneName) => {
    setSelectedZones((prev) =>
      prev.includes(zoneName) ? prev.filter((z) => z !== zoneName) : [...prev, zoneName]
    );
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(MERCHANT_UPI_ID);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 1800);
    } catch {
      setCopiedUpi(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (selectedZones.length === 0) {
      setSubmitError('Please select at least one distribution zone in Lucknow.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName,
          contactName,
          phone,
          email,
          category,
          selectedZones,
          planId: selectedPlan.id,
          bottles,
          offerHeadline,
          qrTarget,
          payeeUpiId,
          transactionId,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSubmitError(data.error || 'Could not save booking. Please try again.');
        return;
      }

      setBookingRef(data.bookingRef);
      setModalOpen(true);
    } catch {
      setSubmitError('Could not connect to the database server. Start it with "npm run server" and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadReceipt = () => {
    const lines = [
      'FWA ADWORKS — CAMPAIGN BOOKING SUMMARY',
      '===============================================',
      `Booking Ref    : ${bookingRef}`,
      `Brand Name     : ${brandName}`,
      `Contact        : ${contactName} (${phone})`,
      `Email          : ${email}`,
      `Category       : ${category}`,
      `Peak Dates     : Dec 25 – Dec 31 (Lucknow)`,
      `Zones          : ${selectedZones.join(', ')}`,
      `Plan           : ${selectedPlan.name} (${selectedPlan.coverage})`,
      `Quantity       : ${bottles} bottles @ ₹${ratePerBottle}/bottle`,
      `Total Payable  : ₹${totalPayable.toLocaleString('en-IN')}`,
      `Offer Text     : ${offerHeadline || 'Not specified'}`,
      `QR Link        : ${qrTarget || 'Not specified'}`,
      `Paid To UPI ID : ${MERCHANT_UPI_ID}`,
      `Payee UPI ID   : ${payeeUpiId.trim()}`,
      `Transaction ID : ${transactionId.trim()}`,
      '===============================================',
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bookingRef || 'fwa-booking'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="order-form" className="form-stack">
      {/* Google-Form-Style Header Card */}
      <div className="card gf-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <span className="text-cyan" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <FileSpreadsheet size={16} />
            <span>Client Campaign Booking Form</span>
          </span>
          <span className="pill pill-emerald">Dec 25 – Dec 31 • ₹{ratePerBottle}/Bottle</span>
        </div>

        <h2 className="section-title" style={{ marginTop: 10 }}>Reserve Your Year-End Bottle Inventory</h2>
        <p className="section-sub">
          Choose a plan (<strong style={{ color: 'var(--text)' }}>₹5/bottle</strong> for 1 of 4 faces or <strong style={{ color: 'var(--text)' }}>₹18/bottle</strong> for whole bottle) and quantity. Pay to the UPI ID below, then enter your <strong style={{ color: 'var(--text)' }}>UPI ID</strong> and <strong style={{ color: 'var(--text)' }}>Transaction ID</strong> to confirm your booking.
        </p>
        <div className="text-rose" style={{ fontSize: 12, fontWeight: 600, marginTop: 8 }}>* Required field</div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Q1 */}
        <div className="card gf-card">
          <label htmlFor="form-brand" className="gf-label">
            1. Your Business / Brand Name <span className="text-rose">*</span>
          </label>
          <input
            id="form-brand"
            type="text"
            required
            value={brandName}
            onChange={(e) => onBrandNameChange(e.target.value)}
            placeholder="Enter the brand name to print on the bottle"
            className="input"
          />
        </div>

        {/* Q2 & Q3 */}
        <div className="card gf-card grid-2">
          <div>
            <label htmlFor="form-contact" className="gf-label">
              2. Contact Person Name <span className="text-rose">*</span>
            </label>
            <input
              id="form-contact"
              type="text"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Your full name"
              className="input"
            />
          </div>
          <div>
            <label htmlFor="form-phone" className="gf-label">
              3. WhatsApp / Mobile Number <span className="text-rose">*</span>
            </label>
            <input
              id="form-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="input"
            />
          </div>
        </div>

        {/* Q4 & Q5 */}
        <div className="card gf-card grid-2">
          <div>
            <label htmlFor="form-email" className="gf-label">
              4. Email (for Invoice &amp; Daily Proof) <span className="text-rose">*</span>
            </label>
            <input
              id="form-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourbusiness.com"
              className="input"
            />
          </div>
          <div>
            <label htmlFor="form-category" className="gf-label">
              5. Business Category <span className="text-rose">*</span>
            </label>
            <select
              id="form-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="select"
            >
              {INDUSTRY_BENEFITS.map((b) => (
                <option key={b.id} value={b.label}>
                  {b.label}
                </option>
              ))}
              <option value="Real Estate & Property">Real Estate &amp; Property</option>
              <option value="Other Local Business">Other Local Business</option>
            </select>
          </div>
        </div>

        {/* Q6: Lucknow Zones */}
        <div className="card gf-card">
          <div className="gf-label">
            6. Where would you prefer more to Distribute Your Bottles? (Dec 25–31) <span className="text-rose">*</span>
          </div>
          <div className="grid-2" style={{ gap: 10 }}>
            {PEAK_ZONES.map((z) => {
              const checked = selectedZones.includes(z.name);
              return (
                <label key={z.id} className={`zone-option ${checked ? 'checked' : ''}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleZone(z.name)}
                    style={{ accentColor: 'var(--cyan)' }}
                  />
                  <span>{z.name}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Q7: Plan & Bottle Quantity */}
        <div className="card gf-card">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <label htmlFor="form-bottles" className="gf-label" style={{ marginBottom: 0 }}>
              7. Choose Your Plan &amp; Bottle Quantity <span className="text-rose">*</span>
            </label>
            <span className="text-cyan" style={{ fontSize: 12, fontWeight: 700 }}>
              Selected Rate: ₹{ratePerBottle} / bottle ({selectedPlan.shortLabel})
            </span>
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
            {SUBSCRIPTION_PLANS.map((plan) => {
              const active = selectedPlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`preset-btn ${active ? 'active' : ''}`}
                  style={{ padding: 12, textAlign: 'left' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{plan.name}</span>
                    <span className={active ? 'text-cyan tabular-nums' : 'tabular-nums'} style={{ fontSize: 14, fontWeight: 800 }}>
                      ₹{plan.rate}/bottle
                    </span>
                  </div>
                  <div className="text-muted" style={{ fontSize: 12, marginTop: 4 }}>
                    {plan.coverage === '1 of 4 faces'
                      ? 'Printing on 1 of 4 faces'
                      : 'Whole bottle printing'}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <input
                id="form-bottles"
                type="number"
                min={100}
                step={50}
                required
                value={bottles}
                onChange={(e) => onBottlesChange(Math.max(100, Number(e.target.value) || 100))}
                className="input tabular-nums"
                style={{ fontSize: 15, fontWeight: 700 }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[500, 1000, 2500, 5000].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => onBottlesChange(q)}
                    className={`tab-btn tabular-nums ${bottles === q ? 'active' : ''}`}
                  >
                    {q.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
            </div>

            <div className="subcard" style={{ padding: 16 }}>
              <div className="text-muted" style={{ fontSize: 12 }}>Total Campaign Investment</div>
              <div className="text-emerald tabular-nums" style={{ fontSize: 24, fontWeight: 800, margin: '4px 0' }}>
                ₹{totalPayable.toLocaleString('en-IN')}
              </div>
              <div className="text-muted tabular-nums" style={{ fontSize: 12 }}>
                {bottles.toLocaleString('en-IN')} bottles × ₹{ratePerBottle}/bottle ({selectedPlan.shortLabel})
              </div>
            </div>
          </div>
        </div>

        {/* Q8 & Q9 */}
        <div className="card gf-card grid-2">
          <div>
            <label htmlFor="form-offer" className="gf-label">
              8. Offer / Headline for Your Bottle
            </label>
            <input
              id="form-offer"
              type="text"
              value={offerHeadline}
              onChange={(e) => onOfferHeadlineChange(e.target.value)}
              placeholder="e.g., Show Bottle for 15% OFF / Free Trial"
              className="input"
            />
          </div>
          <div>
            <label htmlFor="form-qr" className="gf-label">
              9. QR Destination (WhatsApp / Map / Website)
            </label>
            <input
              id="form-qr"
              type="text"
              value={qrTarget}
              onChange={(e) => setQrTarget(e.target.value)}
              placeholder="https://wa.me/91... or website link"
              className="input"
            />
          </div>
        </div>

        {/* Q10: Hardcoded UPI ID Box */}
        <div className="card gf-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>10. Pay via UPI</div>
              <div className="text-muted" style={{ fontSize: 12 }}>
                Send <strong style={{ color: 'var(--text)' }}>₹{totalPayable.toLocaleString('en-IN')}</strong> to this UPI ID, then fill in your payment details below.
              </div>
            </div>
            <span className="pill pill-emerald">UPI ID</span>
          </div>

          <div className="dummy-url-box">
            <div>
              <div className="text-muted" style={{ fontSize: 11, fontWeight: 600, marginBottom: 2 }}>
                Pay To UPI ID
              </div>
              <code className="dummy-url-code" style={{ fontSize: 15, fontWeight: 700 }}>{MERCHANT_UPI_ID}</code>
            </div>
            <button type="button" onClick={handleCopyUpi} className="btn btn-secondary" style={{ padding: '7px 12px', fontSize: 12 }}>
              {copiedUpi ? <Check size={14} color="var(--emerald)" /> : <Copy size={14} />}
              <span>{copiedUpi ? 'Copied' : 'Copy UPI ID'}</span>
            </button>
          </div>
        </div>

        {/* Q11 & Q12: Payee UPI ID & Transaction ID */}
        <div className="card gf-card grid-2">
          <div>
            <label htmlFor="form-payee-upi" className="gf-label">
              11. UPI ID of Payee <span className="text-rose">*</span>
            </label>
            <input
              id="form-payee-upi"
              type="text"
              required
              value={payeeUpiId}
              onChange={(e) => setPayeeUpiId(e.target.value)}
              placeholder="e.g., yourname@okaxis"
              className="input"
            />
          </div>
          <div>
            <label htmlFor="form-txn-id" className="gf-label">
              12. Transaction ID of Payee <span className="text-rose">*</span>
            </label>
            <input
              id="form-txn-id"
              type="text"
              required
              value={transactionId}
              onChange={(e) => setTransactionId(e.target.value)}
              placeholder="e.g., 12-digit UPI Ref / UTR number"
              className="input tabular-nums"
            />
          </div>
        </div>

        {submitError && (
          <div className="text-rose" role="alert" style={{ fontSize: 13, fontWeight: 600 }}>
            {submitError}
          </div>
        )}

        <div>
          <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: '12px 22px', opacity: submitting ? 0.7 : 1 }}>
            <ShieldCheck size={16} />
            <span>{submitting ? 'Saving Order...' : `Submit Booking (₹${totalPayable.toLocaleString('en-IN')})`}</span>
          </button>
        </div>
      </form>

      {/* Booking Confirmation Modal */}
      {modalOpen && (
        <div className="modal-backdrop">
          <div className="card modal-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
              <div>
                <div className="text-emerald" style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Booking Submitted
                </div>
                <h3 style={{ margin: '2px 0 0', fontSize: 16, fontWeight: 700 }}>FWA AdWorks — Order Summary</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="btn-icon"
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="subcard" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Brand:</span>
                <strong style={{ textAlign: 'right' }}>{brandName || 'Client Brand'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Peak Window:</span>
                <strong>Dec 25 – Dec 31 (Lucknow)</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Plan:</span>
                <strong style={{ textAlign: 'right' }}>{selectedPlan.name} ({selectedPlan.coverage})</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Quantity × Rate:</span>
                <strong className="tabular-nums">{bottles.toLocaleString('en-IN')} × ₹{ratePerBottle}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Paid To UPI:</span>
                <strong style={{ wordBreak: 'break-all', textAlign: 'right' }}>{MERCHANT_UPI_ID}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Payee UPI ID:</span>
                <strong style={{ wordBreak: 'break-all', textAlign: 'right' }}>{payeeUpiId.trim()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="text-muted">Transaction ID:</span>
                <strong className="tabular-nums" style={{ wordBreak: 'break-all', textAlign: 'right' }}>{transactionId.trim()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, paddingTop: 8, borderTop: '1px solid var(--border)', fontSize: 14 }}>
                <strong>Total Payable:</strong>
                <strong className="text-emerald tabular-nums">₹{totalPayable.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="callout-emerald" style={{ flexDirection: 'column', gap: 6 }}>
                <div className="text-emerald" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 700 }}>
                  <ShieldCheck size={16} />
                  <span>Booking Details Recorded!</span>
                </div>
                <div>
                  Reference ID: <strong className="tabular-nums">{bookingRef}</strong>
                </div>
                <div className="text-muted">
                  {bottles.toLocaleString('en-IN')} bottles requested for Dec 25–31 across {selectedZones.length} Lucknow zone(s). We will verify your transaction ID and confirm shortly.
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" onClick={handleDownloadReceipt} className="btn btn-primary" style={{ flex: 1 }}>
                  <Download size={14} />
                  <span>Download Summary</span>
                </button>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary">
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
