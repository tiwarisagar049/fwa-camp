import React, { useState } from 'react';
import { CheckCircle2, MapPin, Clock, TrendingUp } from 'lucide-react';
import { PROFIT_FACTORS, INDUSTRY_BENEFITS, PEAK_ZONES, COMPARISON_ROWS } from '../data/campaignData';

export default function ProfitBenefits() {
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRY_BENEFITS[0].id);

  const activeIndustry =
    INDUSTRY_BENEFITS.find((item) => item.id === selectedIndustry) || INDUSTRY_BENEFITS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
      {/* 6 Profit Drivers */}
      <section id="profit-factors">
        <div className="section-header">
          <div>
            <h2 className="section-title">6 Ways This Campaign Directly Grows Your Profit</h2>
            <p className="section-sub">
              Designed for maximum local conversion during the high-spending Dec 25 – Dec 31 week in Lucknow
            </p>
          </div>
          <span className="pill pill-cyan">Built for Measurable ROI</span>
        </div>

        <div className="grid-3">
          {PROFIT_FACTORS.map((factor) => (
            <div
              key={factor.tag}
              className="card"
              style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}
            >
              <div>
                <div className="text-cyan" style={{ fontSize: 12, fontWeight: 700 }}>{factor.tag}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: '8px 0' }}>{factor.title}</h3>
                <p className="text-muted" style={{ fontSize: 13, margin: 0 }}>{factor.desc}</p>
              </div>
              <div
                className="text-emerald"
                style={{
                  paddingTop: 12,
                  borderTop: '1px solid var(--border)',
                  fontSize: 12,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <TrendingUp size={14} />
                <span>{factor.profitImpact}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Generic Category Benefit Explorer (No client names) */}
      <section className="card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div>
          <h2 className="section-title">How Different Businesses Profit From Year-End Water Ads</h2>
          <p className="section-sub">
            Select your business category to see the exact customer-acquisition angle for Dec 25–31
          </p>
        </div>

        <div className="tab-row">
          {INDUSTRY_BENEFITS.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedIndustry(ind.id)}
              className={`tab-btn ${ind.id === selectedIndustry ? 'active' : ''}`}
            >
              {ind.label}
            </button>
          ))}
        </div>

        <div
          className="subcard"
          style={{ padding: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, alignItems: 'center' }}
        >
          <div>
            <div className="text-emerald" style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {activeIndustry.label} • Conversion Strategy
            </div>
            <h3 style={{ fontSize: 18, fontWeight: 700, margin: '8px 0' }}>{activeIndustry.headline}</h3>
            <p className="text-muted" style={{ fontSize: 13, margin: 0 }}>{activeIndustry.whyProfitable}</p>
          </div>

          <div className="card" style={{ padding: 18, borderRadius: 14 }}>
            <div className="text-muted" style={{ fontSize: 12, fontWeight: 500 }}>Recommended Bottle Offer Hook</div>
            <div className="text-cyan" style={{ fontSize: 14, fontWeight: 700, margin: '6px 0 12px' }}>
              &ldquo;{activeIndustry.bestHook}&rdquo;
            </div>
            <div style={{ fontSize: 12, paddingTop: 10, borderTop: '1px solid var(--border)', color: 'var(--muted)' }}>
              Typical Customer Value:{' '}
              <strong style={{ color: 'var(--text)' }}>₹{activeIndustry.avgTicket.toLocaleString('en-IN')}+</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Peak Lucknow Distribution Corridors */}
      <section>
        <div className="section-header">
          <div>
            <h2 className="section-title">High-Footfall Lucknow Zones Covered (Dec 25–31)</h2>
            <p className="section-sub">
              Your bottles go only where active year-end buyers gather—no wasted impressions in empty streets
            </p>
          </div>
        </div>

        <div className="grid-3">
          {PEAK_ZONES.map((zone) => (
            <div key={zone.id} className="card" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                <MapPin size={16} color="var(--cyan)" style={{ flexShrink: 0 }} />
                <span>{zone.name}</span>
              </div>
              <div className="text-muted" style={{ fontSize: 12 }}>{zone.peakCrowd}</div>
              <div className="text-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600 }}>
                <Clock size={14} />
                <span>Peak Window: {zone.bestHours}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section id="comparison" className="card" style={{ padding: 28 }}>
        <div style={{ marginBottom: 16 }}>
          <h2 className="section-title">Profit Comparison: FWA vs. Traditional Local Ads</h2>
          <p className="section-sub">See why ₹5–₹18/bottle outperforms disposable pamphlets and costly traffic hoardings</p>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Advertising Medium</th>
                <th>Attention Duration</th>
                <th>Waste / Ignore Rate</th>
                <th>Tracking &amp; Proof</th>
                <th>Profit Edge</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.channel} className={row.highlight ? 'highlight-row' : ''}>
                  <td style={{ fontWeight: 700 }}>
                    <span className={row.highlight ? 'text-cyan' : ''} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {row.highlight && <CheckCircle2 size={15} color="var(--emerald)" />}
                      {row.channel}
                    </span>
                  </td>
                  <td style={{ fontWeight: 500 }}>{row.attention}</td>
                  <td className={row.highlight ? 'text-emerald' : 'text-muted'} style={{ fontWeight: row.highlight ? 600 : 400 }}>
                    {row.waste}
                  </td>
                  <td>{row.tracking}</td>
                  <td className={row.highlight ? '' : 'text-muted'} style={{ fontWeight: row.highlight ? 600 : 400 }}>
                    {row.profitEdge}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
