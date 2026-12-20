import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProfitBenefits from './components/ProfitBenefits';
import ProfitCalculator from './components/ProfitCalculator';
import OrderFormSection from './components/OrderFormSection';
import FestiveBackdrop from './components/FestiveBackdrop';
import { GST_NUMBER, SUBSCRIPTION_PLANS } from './data/campaignData';

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState(SUBSCRIPTION_PLANS[1].id);
  const [bottles, setBottles] = useState(1000);
  const [brandName, setBrandName] = useState('YOUR BRAND NAME');
  const [offerHeadline, setOfferHeadline] = useState('FLAT 15% OFF • DEC 25–31');

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((plan) => plan.id === selectedPlanId) || SUBSCRIPTION_PLANS[1];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <div className="app-shell">
      <FestiveBackdrop />
      <Navbar />

      <main className="container main-content">
        <HeroSection selectedPlan={selectedPlan} onSelectPlan={setSelectedPlanId} />

        <ProfitBenefits />

        <ProfitCalculator
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlanId}
          bottles={bottles}
          onBottlesChange={setBottles}
          brandName={brandName}
          onBrandNameChange={setBrandName}
          offerHeadline={offerHeadline}
          onOfferHeadlineChange={setOfferHeadline}
        />

        <OrderFormSection
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlanId}
          bottles={bottles}
          onBottlesChange={setBottles}
          brandName={brandName}
          onBrandNameChange={setBrandName}
        />
      </main>

      <footer className="footer">
        <div className="footer-greeting">Warm Christmas Wishes &amp; a Prosperous New Year 2027</div>
        <div>FWA AdWorks • Year-End Peak Bottle Media Campaign (Dec 25 – Dec 31) • Lucknow</div>
        <div className="tabular-nums" style={{ marginTop: 6, color: 'var(--cyan)', fontWeight: 600 }}>
          GST Registered Business • GSTIN: {GST_NUMBER}
        </div>
      </footer>
    </div>
  );
}
