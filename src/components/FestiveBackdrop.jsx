import React from 'react';

const SNOWFLAKES = [
  { left: '3%', size: 6, dur: '16s', delay: '-2s', opacity: 0.65, drift: '28px', kind: 'snow' },
  { left: '8%', size: 4, dur: '21s', delay: '-11s', opacity: 0.5, drift: '-22px', kind: 'gold' },
  { left: '14%', size: 9, dur: '24s', delay: '-5s', opacity: 0.35, drift: '36px', kind: 'snow' },
  { left: '19%', size: 5, dur: '18s', delay: '-14s', opacity: 0.55, drift: '-18px', kind: 'snow' },
  { left: '25%', size: 7, dur: '22s', delay: '-7s', opacity: 0.45, drift: '24px', kind: 'gold' },
  { left: '31%', size: 4, dur: '15s', delay: '-1s', opacity: 0.6, drift: '-30px', kind: 'snow' },
  { left: '37%', size: 8, dur: '26s', delay: '-16s', opacity: 0.3, drift: '34px', kind: 'snow' },
  { left: '43%', size: 5, dur: '19s', delay: '-9s', opacity: 0.5, drift: '-20px', kind: 'gold' },
  { left: '49%', size: 6, dur: '20s', delay: '-3s', opacity: 0.48, drift: '22px', kind: 'snow' },
  { left: '55%', size: 4, dur: '17s', delay: '-12s', opacity: 0.55, drift: '-26px', kind: 'snow' },
  { left: '61%', size: 8, dur: '25s', delay: '-8s', opacity: 0.35, drift: '32px', kind: 'gold' },
  { left: '67%', size: 5, dur: '18s', delay: '-15s', opacity: 0.52, drift: '-16px', kind: 'snow' },
  { left: '73%', size: 7, dur: '23s', delay: '-4s', opacity: 0.42, drift: '26px', kind: 'snow' },
  { left: '79%', size: 4, dur: '16s', delay: '-10s', opacity: 0.6, drift: '-24px', kind: 'gold' },
  { left: '84%', size: 9, dur: '27s', delay: '-6s', opacity: 0.32, drift: '30px', kind: 'snow' },
  { left: '90%', size: 5, dur: '20s', delay: '-13s', opacity: 0.55, drift: '-22px', kind: 'snow' },
  { left: '95%', size: 6, dur: '17s', delay: '-2s', opacity: 0.48, drift: '-14px', kind: 'gold' },
  { left: '11%', size: 3, dur: '14s', delay: '-7s', opacity: 0.5, drift: '18px', kind: 'snow' },
  { left: '46%', size: 3, dur: '15s', delay: '-13s', opacity: 0.45, drift: '16px', kind: 'gold' },
  { left: '64%', size: 4, dur: '19s', delay: '-6s', opacity: 0.4, drift: '-28px', kind: 'snow' },
  { left: '88%', size: 3, dur: '14s', delay: '-9s', opacity: 0.5, drift: '20px', kind: 'gold' },
];

const GARLAND_BULBS = Array.from({ length: 18 }, (_, i) => {
  const palette = ['bulb-gold', 'bulb-ruby', 'bulb-pine', 'bulb-champagne'];
  return {
    id: i,
    tone: palette[i % palette.length],
    delay: `${(i * 0.42) % 3.2}s`,
    drop: i % 2 === 0 ? '4px' : '9px',
  };
});

export default function FestiveBackdrop() {
  return (
    <div className="festive-backdrop" aria-hidden="true">
      {/* Ambient Holiday Aurora Glows */}
      <div className="aurora aurora-gold" />
      <div className="aurora aurora-pine" />
      <div className="aurora aurora-ruby" />

      {/* Delicate Falling Snow & Gold Sparkle Bokeh */}
      <div className="snow-field">
        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            className={`snow-flake ${flake.kind === 'gold' ? 'snow-gold' : ''}`}
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.dur,
              animationDelay: flake.delay,
              '--drift': flake.drift,
            }}
          />
        ))}
      </div>

      {/* Subtle Fairy String Lights along the top edge */}
      <div className="garland-strip">
        {GARLAND_BULBS.map((bulb) => (
          <span
            key={bulb.id}
            className={`garland-bulb ${bulb.tone}`}
            style={{ animationDelay: bulb.delay, marginTop: bulb.drop }}
          />
        ))}
      </div>
    </div>
  );
}
