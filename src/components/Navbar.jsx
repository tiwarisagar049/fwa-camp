import React from 'react';
import { Droplets, ArrowRight } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="brand-lockup">
          <div className="brand-icon">
            <Droplets size={20} />
          </div>
          <div>
            <div className="brand-title">FWA AdWorks</div>
            <div className="brand-sub">Christmas &amp; New Year Edition • Lucknow</div>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#profit-factors">Why It Profits</a>
          <a href="#calculator">ROI &amp; Bottle Studio</a>
          <a href="#comparison">Ad Comparison</a>
          <a href="#order-form">Book Campaign</a>
        </nav>

        <div className="nav-actions">
          <a href="#order-form" className="btn btn-primary">
            <span>Book From ₹5/Bottle</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
