import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface HeaderProps {
  activeTab: 'maker' | 'copilot';
  setActiveTab: (tab: 'maker' | 'copilot') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="w-full bg-cream-50 border-b border-sand-300 py-4 px-6 md:px-12 sticky top-0 z-50 transition-all duration-300 shadow-sm luxury-shadow">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex items-center justify-center border-2 border-terracotta-500 rounded-sm relative overflow-hidden group">
            <span className="text-terracotta-500 font-serif font-bold text-xl leading-none transition-transform group-hover:scale-110">E</span>
            <div className="absolute inset-0 border border-sand-300 scale-90 pointer-events-none"></div>
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-serif font-semibold tracking-wider text-charcoal-900 leading-none">
              {BRAND_CONFIG.name}
            </h1>
            <span className="text-[10px] tracking-[0.2em] font-medium text-sand-500 uppercase">
              {BRAND_CONFIG.shortTagline}
            </span>
          </div>
        </div>

        {/* Center: Navigation & APP Title */}
        <div className="flex flex-col items-center">
          <div className="flex bg-sand-100 p-1 rounded-md border border-sand-300">
            <button
              onClick={() => setActiveTab('maker')}
              className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                activeTab === 'maker'
                  ? 'bg-cream-50 text-terracotta-500 shadow-sm font-bold'
                  : 'text-sand-500 hover:text-charcoal-900'
              }`}
            >
              Post Maker
            </button>
            <button
              onClick={() => setActiveTab('copilot')}
              className={`px-4 py-2 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                activeTab === 'copilot'
                  ? 'bg-cream-50 text-terracotta-500 shadow-sm font-bold'
                  : 'text-sand-500 hover:text-charcoal-900'
              }`}
            >
              Marketing Copilot
            </button>
          </div>
          <span className="text-[9px] tracking-[0.3em] font-semibold text-terracotta-600 mt-1 uppercase">
            PROPERTY POST MAKER & COPILOT
          </span>
        </div>

        {/* Right: Empty spacer to maintain layout symmetry */}
        <div className="hidden md:block w-32"></div>
      </div>
    </header>
  );
};
