import React, { useState } from 'react';
import { Calculator, QrCode, Palette, RotateCw, TrendingUp, CheckCircle2 } from 'lucide-react';
import { SUBSCRIPTION_PLANS, BOTTLE_THEMES } from '../data/campaignData';

const PRESETS = [500, 1000, 2500, 5000];

export default function ProfitCalculator({
  selectedPlan,
  onSelectPlan,
  bottles,
  onBottlesChange,
  brandName,
  onBrandNameChange,
  offerHeadline,
  onOfferHeadlineChange,
}) {
  const [avgSaleValue, setAvgSaleValue] = useState(1200);
  const [scanRatePct, setScanRatePct] = useState(8);
  const [convRatePct, setConvRatePct] = useState(30);
  const [bottleTheme, setBottleTheme] = useState(BOTTLE_THEMES[0]);
  const [showBackView, setShowBackView] = useState(false);

  const ratePerBottle = selectedPlan.rate;
  const totalCost = bottles * ratePerBottle;
  const estImpressions = Math.round(bottles * 1.45);
  const estScans = Math.max(1, Math.round((bottles * scanRatePct) / 100));
  const estCustomers = Math.max(1, Math.round((estScans * convRatePct) / 100));
  const estRevenue = estCustomers * avgSaleValue;
  const netGain = estRevenue - totalCost;
  const roiMultiple = totalCost > 0 ? (estRevenue / totalCost).toFixed(1) : '0.0';
  const breakEvenCustomers = Math.max(1, Math.ceil(totalCost / Math.max(1, avgSaleValue)));

  return (
    <section id="calculator" className="calc-layout">
      {/* Left: Profit & ROI Calculator */}
      <div className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div className="text-cyan" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Calculator size={14} />
              <span>Client Profit &amp; Break-Even Calculator</span>
            </div>
            <h2 className="section-title" style={{ marginTop: 4 }}>See Your Expected Return Before You Spend</h2>
            <p className="section-sub">
              Choose a subscription plan: <strong style={{ color: 'var(--text)' }}>₹5/bottle</strong> (1 of 4 faces) or <strong style={{ color: 'var(--text)' }}>₹18/bottle</strong> (whole bottle printing)
            </p>
          </div>
          <span className="pill pill-emerald tabular-nums">₹{ratePerBottle} / bottle • {selectedPlan.shortLabel}</span>
        </div>

        {/* Subscription Plans */}
        <div>
          <div className="text-muted" style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>
            Choose Your Printing Subscription Plan:
          </div>
          <div className="grid-2" style={{ gap: 12 }}>
            {SUBSCRIPTION_PLANS.map((plan) => {
              const active = selectedPlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`preset-btn ${active ? 'active' : ''}`}
                  style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, width: '100%' }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 700 }}>{plan.name}</div>
                      <div className="text-muted" style={{ fontSize: 12, marginTop: 2 }}>{plan.coverage}</div>
                    </div>
                    {plan.badge && <span className="pill pill-emerald" style={{ fontSize: 10, padding: '3px 8px' }}>{plan.badge}</span>}
                  </div>
                  <div className={active ? 'text-cyan tabular-nums' : 'tabular-nums'} style={{ fontSize: 22, fontWeight: 800 }}>
                    ₹{plan.rate}
                    <span className="text-muted" style={{ fontSize: 12, fontWeight: 500 }}> / bottle</span>
                  </div>
                  <div className="text-muted" style={{ fontSize: 12, lineHeight: 1.4 }}>{plan.description}</div>
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12 }}>
                    {plan.features.map((feat) => (
                      <li key={feat} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <CheckCircle2 size={13} color={active ? 'var(--emerald)' : 'var(--muted)'} style={{ flexShrink: 0 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>

        {/* Presets */}
        <div>
          <div className="text-muted" style={{ fontSize: 12, fontWeight: 500, marginBottom: 8 }}>
            Select a Year-End Batch (Dec 25–31):
          </div>
          <div className="grid-4">
            {PRESETS.map((qty) => {
              const active = bottles === qty;
              return (
                <button
                  key={qty}
                  type="button"
                  onClick={() => onBottlesChange(qty)}
                  className={`preset-btn ${active ? 'active' : ''}`}
                >
                  <div style={{ fontSize: 13, fontWeight: 700 }} className="tabular-nums">
                    {qty.toLocaleString('en-IN')} Bottles
                  </div>
                  <div className={active ? 'text-cyan tabular-nums' : 'text-muted tabular-nums'} style={{ fontSize: 12, marginTop: 2 }}>
                    ₹{(qty * ratePerBottle).toLocaleString('en-IN')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Slider + Direct Input */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <label htmlFor="roi-bottles" style={{ fontSize: 13, fontWeight: 600 }}>
              Campaign Bottle Quantity
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input
                id="roi-bottles"
                type="number"
                min={100}
                max={50000}
                step={50}
                value={bottles}
                onChange={(e) => onBottlesChange(Math.max(100, Number(e.target.value) || 100))}
                className="input tabular-nums"
                style={{ width: 105, textAlign: 'right', fontWeight: 700 }}
              />
              <span className="text-muted" style={{ fontSize: 12 }}>bottles</span>
            </div>
          </div>
          <input
            type="range"
            min={100}
            max={10000}
            step={100}
            value={Math.min(bottles, 10000)}
            onChange={(e) => onBottlesChange(Number(e.target.value))}
            className="range-input"
          />
        </div>

        {/* Business Economics Controls */}
        <div className="subcard" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="text-cyan" style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Adjust to Your Business Numbers
          </div>

          <div className="grid-3">
            <div>
              <label htmlFor="avg-sale" className="text-muted" style={{ display: 'block', fontSize: 12, marginBottom: 6 }}>
                Your Avg. Sale / Customer (₹)
              </label>
              <input
                id="avg-sale"
                type="number"
                min={100}
                step={100}
                value={avgSaleValue}
                onChange={(e) => setAvgSaleValue(Math.max(50, Number(e.target.value) || 100))}
                className="input tabular-nums"
                style={{ fontWeight: 700 }}
              />
            </div>

            <div>
              <label htmlFor="scan-rate" className="text-muted" style={{ display: 'block', fontSize: 12, marginBottom: 6 }}>
                Est. QR Scan Rate: <strong className="text-cyan">{scanRatePct}%</strong>
              </label>
              <input
                id="scan-rate"
                type="range"
                min={3}
                max={20}
                value={scanRatePct}
                onChange={(e) => setScanRatePct(Number(e.target.value))}
                className="range-input"
                style={{ marginTop: 8 }}
              />
            </div>

            <div>
              <label htmlFor="conv-rate" className="text-muted" style={{ display: 'block', fontSize: 12, marginBottom: 6 }}>
                Scan-to-Buyer Rate: <strong className="text-emerald">{convRatePct}%</strong>
              </label>
              <input
                id="conv-rate"
                type="range"
                min={10}
                max={60}
                step={5}
                value={convRatePct}
                onChange={(e) => setConvRatePct(Number(e.target.value))}
                className="range-input"
                style={{ marginTop: 8 }}
              />
            </div>
          </div>
        </div>

        {/* Live Profit Output */}
        <div className="grid-4">
          <div className="subcard metric-box">
            <div className="metric-lbl">Your Ad Spend</div>
            <div className="metric-val text-cyan tabular-nums">₹{totalCost.toLocaleString('en-IN')}</div>
            <div className="metric-lbl tabular-nums">{bottles.toLocaleString('en-IN')} × ₹{ratePerBottle}</div>
          </div>

          <div className="subcard metric-box">
            <div className="metric-lbl">Est. New Buyers</div>
            <div className="metric-val tabular-nums">{estCustomers.toLocaleString('en-IN')}</div>
            <div className="metric-lbl tabular-nums">from ~{estScans.toLocaleString('en-IN')} QR scans</div>
          </div>

          <div className="subcard metric-box">
            <div className="metric-lbl">Est. Sales Revenue</div>
            <div className="metric-val text-emerald tabular-nums">₹{estRevenue.toLocaleString('en-IN')}</div>
            <div className="metric-lbl tabular-nums">~{estImpressions.toLocaleString('en-IN')} eyeballs</div>
          </div>

          <div className="subcard metric-box">
            <div className="metric-lbl">Projected ROI</div>
            <div className="metric-val text-emerald tabular-nums">{roiMultiple}×</div>
            <div className="metric-lbl tabular-nums">
              {netGain >= 0 ? `+₹${netGain.toLocaleString('en-IN')} net` : 'Adjust offer/ticket'}
            </div>
          </div>
        </div>

        <div className="callout-emerald">
          <TrendingUp size={16} color="var(--emerald)" style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            <strong>Break-Even Insight:</strong> At ₹{avgSaleValue.toLocaleString('en-IN')} per customer, you only need{' '}
            <strong className="tabular-nums">{breakEvenCustomers} paying customer{breakEvenCustomers > 1 ? 's' : ''}</strong>{' '}
            out of {bottles.toLocaleString('en-IN')} bottles to recover 100% of your ad cost. Every conversion after that is pure upside.
          </span>
        </div>
      </div>

      {/* Right: Creative Bottle Ad Studio */}
      <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Live Bottle Ad Studio</div>
            <div className="text-muted" style={{ fontSize: 12 }}>Preview how your brand looks in a customer&apos;s hand</div>
          </div>
          <button
            type="button"
            onClick={() => setShowBackView((v) => !v)}
            className="btn btn-secondary"
            style={{ padding: '7px 12px', fontSize: 12 }}
          >
            <RotateCw size={14} />
            <span>{showBackView ? 'Front View' : 'QR Side'}</span>
          </button>
        </div>

        <div className="grid-2">
          <div>
            <label htmlFor="studio-brand" className="text-muted" style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>
              Brand Headline
            </label>
            <input
              id="studio-brand"
              type="text"
              maxLength={32}
              value={brandName}
              onChange={(e) => onBrandNameChange(e.target.value)}
              placeholder="YOUR BRAND NAME"
              className="input"
            />
          </div>
          <div>
            <label htmlFor="studio-offer" className="text-muted" style={{ display: 'block', fontSize: 12, marginBottom: 4 }}>
              Year-End Offer Text
            </label>
            <input
              id="studio-offer"
              type="text"
              maxLength={36}
              value={offerHeadline}
              onChange={(e) => onOfferHeadlineChange(e.target.value)}
              placeholder="FLAT 15% OFF • DEC 25–31"
              className="input"
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <span className="text-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
            <Palette size={14} />
            Label Color:
          </span>
          <div className="color-dots">
            {BOTTLE_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.name}
                onClick={() => setBottleTheme(t)}
                className={`color-dot ${bottleTheme.id === t.id ? 'active' : ''}`}
                style={{ backgroundColor: t.hex }}
              />
            ))}
          </div>
        </div>

        <div className="subcard bottle-stage">
          <div className="bottle-wrap">
            <div className="bottle-cap" style={{ backgroundColor: bottleTheme.hex }} />
            <div className="bottle-neck" />
            <div className="bottle-shoulder" />

            <div className="bottle-label" style={{ backgroundColor: bottleTheme.hex }}>
              {!showBackView ? (
                <>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.9 }}>
                    Complimentary Water
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, lineHeight: 1.2, wordBreak: 'break-word' }}>
                    {brandName.trim() || 'YOUR BRAND NAME'}
                  </div>
                  <div className="bottle-offer-pill">
                    {offerHeadline.trim() || 'YEAR-END SPECIAL OFFER'}
                  </div>
                  <div style={{ fontSize: 11, opacity: 0.92 }}>Scan QR on bottle to redeem</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    Instant Offer Access
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <div style={{ padding: 8, borderRadius: 10, background: '#fff', color: '#0f172a' }}>
                      <QrCode size={48} />
                    </div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>Valid Dec 25 – Dec 31 • Lucknow</div>
                  <div style={{ fontSize: 11, opacity: 0.85 }}>FSSAI &amp; Batch Compliant</div>
                </>
              )}
            </div>

            <div className="bottle-base">500ml Packaged Water</div>
          </div>
        </div>

        <p className="text-muted" style={{ fontSize: 12, textAlign: 'center', margin: 0 }}>
          Full-color waterproof BOPP / vinyl branding with your logo, offer, map pin &amp; trackable QR.
        </p>
      </div>
    </section>
  );
}
