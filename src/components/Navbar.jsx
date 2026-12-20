import React from 'react';
import { Droplets, Sun, Moon, ArrowRight } from 'lucide-react';

export default function Navbar({ darkMode, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="brand-lockup">
          <div className="brand-icon">
            <Droplets size={20} />
          </div>
          <div>
            <div className="brand-title">FWA AdWorks</div>
            <div className="brand-sub">Lucknow Hyperlocal Bottle Media</div>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#profit-factors">Why It Profits</a>
          <a href="#calculator">ROI &amp; Bottle Studio</a>
          <a href="#comparison">Ad Comparison</a>
          <a href="#order-form">Book Campaign</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle Light/Dark Mode"
            className="btn-icon"
          >
            {darkMode ? <Sun size={16} color="#fbbf24" /> : <Moon size={16} />}
          </button>

          <a href="#order-form" className="btn btn-primary">
            <span>Book From ₹5/Bottle</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
