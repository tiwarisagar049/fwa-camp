export const GST_NUMBER = '09DSEPM1712E1Z0';

export const SUBSCRIPTION_PLANS = [
  {
    id: 'single-face',
    name: 'Single Face Plan',
    rate: 5,
    coverage: '1 of 4 faces',
    shortLabel: '1 of 4 Faces',
    description: 'Printing on 1 of 4 faces of the bottle — high-reach budget branding.',
    features: [
      'Custom ad printed on 1 of 4 bottle faces',
      'QR code & offer headline included',
      'Dec 25 – Dec 31 Lucknow distribution',
      'Timestamped proof photos',
    ],
  },
  {
    id: 'full-wrap',
    name: 'Whole Bottle Plan',
    rate: 18,
    coverage: 'Whole bottle',
    shortLabel: 'Whole Bottle',
    badge: 'Best Recall',
    description: 'Complete whole bottle printing — exclusive 360° brand visibility.',
    features: [
      'Exclusive full-wrap whole bottle printing',
      'Front & back QR + offer branding',
      'Dec 25 – Dec 31 Lucknow distribution',
      'Proof photos, videos & daily reports',
    ],
  },
];

export const RATE_PER_BOTTLE = 18;

export const PEAK_ZONES = [
  {
    id: 'hazratganj',
    name: 'Hazratganj & Metro Corridor',
    peakCrowd: 'Evening shoppers, families & youth',
    bestHours: '12 PM – 9 PM',
  },
  {
    id: 'gomti-nagar',
    name: 'Gomti Nagar (Patrakarpuram & Vibhuti Khand)',
    peakCrowd: 'Corporate professionals, diners & mall visitors',
    bestHours: '1 PM – 10 PM',
  },
  {
    id: 'aliganj-kapoorthala',
    name: 'Kapoorthala & Aliganj Hubs',
    peakCrowd: 'Students, young commuters & coaching traffic',
    bestHours: '9 AM – 7 PM',
  },
  {
    id: 'alambagh',
    name: 'Alambagh & Kanpur Road Belt',
    peakCrowd: 'Transit travelers, mall footfall & families',
    bestHours: '11 AM – 9 PM',
  },
  {
    id: 'aminabad-chowk',
    name: 'Aminabad & Old City Markets',
    peakCrowd: 'High-volume festive & winter market buyers',
    bestHours: '12 PM – 9 PM',
  },
  {
    id: 'custom-venue',
    name: 'Your Storefront / Private Event Activation',
    peakCrowd: 'Targeted walk-ins, exhibitions & year-end fests',
    bestHours: 'Custom Schedule',
  },
];

export const PROFIT_FACTORS = [
  {
    tag: '01 • Zero Throwaway Waste',
    title: '10–15 Minutes of Undivided Attention',
    desc: 'Paper flyers are dropped within 5 seconds. Free drinking water is carried, held, and looked at repeatedly while people shop, walk, or commute.',
    profitImpact: 'Up to 5× higher brand recall per rupee spent',
  },
  {
    tag: '02 • Reciprocity Effect',
    title: 'Instant Goodwill Converts Skeptics into Buyers',
    desc: 'When a person receives a free, clean, sealed water bottle during a busy outing, they naturally feel positive toward the brand paying for it.',
    profitImpact: 'Higher coupon redemption & walk-in trust',
  },
  {
    tag: '03 • Direct Action Funnel',
    title: 'Built-In QR Code Drives Walk-Ins & Leads',
    desc: 'Every bottle turns physical hydration into digital revenue—linking directly to your WhatsApp offer, Google Maps pin, menu, or booking page.',
    profitImpact: 'Track exact scan counts & campaign ROI',
  },
  {
    tag: '04 • Low Break-Even Point',
    title: 'Recover Full Ad Spend in Just a Handful of Sales',
    desc: 'Starting at ₹5 per bottle (1 of 4 faces) or ₹18 per bottle (whole bottle), even a small fraction of recipients redeeming your year-end offer covers your campaign cost.',
    profitImpact: 'Predictable, low-risk customer acquisition',
  },
  {
    tag: '05 • Zero Ad-Blockers',
    title: '100% Human-to-Human Delivery in Peak Crowds',
    desc: 'Online ads get scrolled past in 1 second and hoardings blend into traffic. Our promoters place your brand directly into your buyer’s hand.',
    profitImpact: 'Guaranteed physical impression from ₹5',
  },
  {
    tag: '06 • Transparent Proof',
    title: 'Timestamped Photos, Videos & Daily Reports',
    desc: 'Know exactly where your budget went. Receive daily location-tagged distribution visuals and QR scan performance from Dec 25 to Dec 31.',
    profitImpact: 'Full accountability for every bottle funded',
  },
];

export const INDUSTRY_BENEFITS = [
  {
    id: 'food',
    label: 'Cafes, Bakeries & Dining',
    avgTicket: 650,
    headline: 'Turn Thirsty Market Shoppers into Immediate Dine-In & Takeaway Tables',
    whyProfitable:
      'People walking through busy Lucknow markets between Dec 25–31 are actively looking for places to eat and celebrate. A free bottle with a "Show this bottle / Scan QR for 15% OFF or Free Add-on" pulls nearby footfall straight to your counter.',
    bestHook: 'Free Dessert / 15% OFF Year-End Table Offer',
  },
  {
    id: 'education',
    label: 'Coaching & Institutes',
    avgTicket: 12000,
    headline: 'Capture High-Intent Student Leads Without Wasted Pamphlets',
    whyProfitable:
      'Students ignore paper flyers outside coaching hubs. A free water bottle with a QR link to a "Free Mock Test / Scholarship Registration / Demo Pass" delivers direct WhatsApp leads where just 2–3 enrollments multiply your campaign spend.',
    bestHook: 'Scan QR for Free Demo Class & Year-End Scholarship',
  },
  {
    id: 'fitness',
    label: 'Gyms, Salons & Wellness',
    avgTicket: 4500,
    headline: 'Ride the New Year Resolution Wave Starting Dec 25',
    whyProfitable:
      'Dec 25–31 is the exact week people decide on New Year fitness and grooming goals. Hydration + wellness is a natural brand fit—handing out a "7-Day Free Trial / New Year Membership Lock" QR captures resolutions before competitors.',
    bestHook: 'Claim 7-Day Free Pass + Zero Joining Fee',
  },
  {
    id: 'auto',
    label: 'EV, Two-Wheelers & Retail',
    avgTicket: 8000,
    headline: 'Generate Local Test Rides & Showroom Footfall at a Fraction of Billboard Cost',
    whyProfitable:
      'Instead of spending ₹80,000+ on a static traffic hoarding that commuters cannot scan, put your year-end exchange bonus or zero-down-payment offer in buyers’ hands with a 1-tap test-ride QR.',
    bestHook: 'Book Free Test Ride • Year-End Bonus Inside',
  },
  {
    id: 'health',
    label: 'Clinics & Diagnostics',
    avgTicket: 2000,
    headline: 'Build Community Trust Around Safe Hydration & Preventive Care',
    whyProfitable:
      'Clean drinking water naturally aligns with health and wellness brands. Offering a year-end preventive health checkup or free consultation QR builds high-trust patient recall across residential and market zones.',
    bestHook: 'Scan for 20% OFF Preventive Health Checkup',
  },
];

export const COMPARISON_ROWS = [
  {
    channel: 'FWA Free Water Bottles (₹5 or ₹18/unit)',
    highlight: true,
    attention: '10–15 minutes active hold',
    waste: 'Near 0% (kept & consumed)',
    tracking: 'Live QR scans + photo proof',
    profitEdge: 'High goodwill + direct coupon walk-ins',
  },
  {
    channel: 'Printed Paper Flyers',
    highlight: false,
    attention: '2–4 seconds',
    waste: '80%+ discarded immediately',
    tracking: 'Rarely scanned',
    profitEdge: 'Low cost, very low conversion',
  },
  {
    channel: 'Outdoor Hoardings / Billboards',
    highlight: false,
    attention: '3–5 seconds in traffic',
    waste: 'High banner blindness',
    tracking: 'Not scannable while driving',
    profitEdge: 'High fixed budget (₹50k–₹1.5L+)',
  },
  {
    channel: 'Paid Social Media Ads',
    highlight: false,
    attention: '1–2 seconds before scroll',
    waste: 'High feed fatigue',
    tracking: 'Clicks only (no physical feel)',
    profitEdge: 'No real-world reciprocity',
  },
];

export const BOTTLE_THEMES = [
  { id: 'cyan', name: 'Aqua Cyan', hex: '#0891b2' },
  { id: 'emerald', name: 'Profit Emerald', hex: '#059669' },
  { id: 'amber', name: 'Festive Gold', hex: '#d97706' },
  { id: 'rose', name: 'Year-End Crimson', hex: '#e11d48' },
  { id: 'slate', name: 'Executive Slate', hex: '#1e293b' },
];
