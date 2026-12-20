import React from 'react';
import { TrendingUp, Sparkles, QrCode, ShieldCheck, Calendar, ArrowRight } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/campaignData';

export default function HeroSection({ selectedPlan, onSelectPlan }) {
  return (
    <section className="card hero-card">
      <div>
        <div className="pill pill-emerald">
          <Calendar size={14} />
          <span>Year-End Peak Rush: Dec 25 – Dec 31 • Lucknow</span>
        </div>

        <h1 className="hero-title">
          Turn Every <span className="text-cyan">₹{selectedPlan.rate} Bottle</span> Into a High-Converting Brand Salesperson
        </h1>

        <p className="hero-desc">
          Between <strong>December 25 and December 31</strong>, Lucknow experiences its biggest outdoor shopping,
          dining, and celebration crowd of the year. Instead of paying for flyers people throw away or hoardings
          people drive past, place your brand offer directly in customers&apos; hands on a free bottle of water.
        </p>

        <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
          {SUBSCRIPTION_PLANS.map((plan) => {
            const active = selectedPlan.id === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => onSelectPlan(plan.id)}
                className={`preset-btn ${active ? 'active' : ''}`}
                style={{ padding: 12 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{plan.name}</span>
                  <span className={active ? 'text-cyan tabular-nums' : 'tabular-nums'} style={{ fontSize: 15, fontWeight: 800 }}>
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

        <div className="grid-3" style={{ marginBottom: 20 }}>
          <div className="subcard metric-box">
            <div className="metric-val text-cyan tabular-nums">₹5 / ₹18</div>
            <div className="metric-lbl">2 flexible plans</div>
          </div>
          <div className="subcard metric-box">
            <div className="metric-val text-emerald tabular-nums">10–15m</div>
            <div className="metric-lbl">Active hand-held time</div>
          </div>
          <div className="subcard metric-box">
            <div className="metric-val tabular-nums">5×</div>
            <div className="metric-lbl">Higher recall vs flyers</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <a href="#calculator" className="btn btn-primary">
            <TrendingUp size={16} />
            <span>Calculate Your Profit &amp; ROI</span>
          </a>
          <a href="#order-form" className="btn btn-secondary">
            <span>Reserve Dec 25–31 Slot</span>
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="subcard step-panel">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid var(--border)',
            paddingBottom: 12,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--cyan)' }}>
            Why Your Business Profits More
          </span>
          <Sparkles size={16} color="var(--amber)" />
        </div>

        <div className="step-item">
          <div className="step-badge" style={{ background: 'var(--cyan-soft)', color: 'var(--cyan)' }}>1</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Zero Ad Waste</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              Nobody throws away free sealed drinking water—your ad stays with the buyer while they walk and shop.
            </div>
          </div>
        </div>

        <div className="step-item">
          <div className="step-badge" style={{ background: 'var(--emerald-soft)', color: 'var(--emerald)' }}>2</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Instant Reciprocity Converts Better</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              Helping someone hydrate builds immediate goodwill, lifting coupon redemptions and walk-in trust.
            </div>
          </div>
        </div>

        <div className="step-item">
          <div className="step-badge" style={{ background: 'var(--amber-soft)', color: 'var(--amber)' }}>
            <QrCode size={15} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>QR-Driven Walk-Ins &amp; WhatsApp Leads</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              Turn offline crowd impressions directly into measurable phone inquiries, map visits, and sales.
            </div>
          </div>
        </div>

        <div className="step-item">
          <div className="step-badge" style={{ background: 'var(--cyan-soft)', color: 'var(--cyan)' }}>
            <ShieldCheck size={15} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>100% Proof of Distribution</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
              Every bottle is backed by location-tagged photos, videos, and live QR scan reporting.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
