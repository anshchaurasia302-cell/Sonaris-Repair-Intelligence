import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cpu, User, Menu, X, Globe, Wrench } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  onNavClick: (tab: string) => void;
  activeTab: string;
  onStartDiagnosis: () => void;
}

export default function Navbar({ onNavClick, activeTab, onStartDiagnosis }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'How It Works', id: 'how-it-works' },
    { label: 'Supported Devices', id: 'supported-devices' },
    { label: 'FAQ', id: 'faq' }
  ];

  return (
    <nav
      id="main-nav"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-brand-bg/85 backdrop-blur-md shadow-sm border-b border-brand-secondary/30 py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Brand */}
          <div 
            id="logo-container"
            onClick={() => onNavClick('home')}
            className="group"
          >
            <Logo variant="horizontal" size={44} />
          </div>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => {
                  onNavClick(item.id);
                  const el = document.getElementById(item.id);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`font-sans text-sm font-medium transition-colors hover:text-brand-primary text-left cursor-pointer ${
                  activeTab === item.id 
                    ? 'text-brand-primary border-b-2 border-brand-primary pb-1' 
                    : 'text-brand-text/95'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Handlers */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              id="btn-header-cta"
              onClick={onStartDiagnosis}
              className="px-5 py-2.5 text-sm font-bold rounded-xl bg-brand-primary text-brand-bg hover:bg-brand-primary/90 hover:scale-[1.02] shadow-md shadow-brand-primary/20 transition-all cursor-pointer"
            >
              Diagnose My Device
            </button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              id="btn-mobile-diagnosis"
              onClick={onStartDiagnosis}
              className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-brand-primary text-brand-bg hover:bg-brand-primary/90 transition-all cursor-pointer mr-1"
            >
              Diagnose
            </button>
            <button
              id="btn-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-brand-text hover:bg-brand-secondary/40 focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden bg-brand-bg border-b border-brand-secondary/40 py-4 px-4 shadow-xl transition-all duration-300">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavClick(item.id);
                  const el = document.getElementById(item.id);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`py-2 text-base font-semibold text-left border-b border-brand-secondary/20 block cursor-pointer ${
                  activeTab === item.id ? 'text-brand-primary' : 'text-brand-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
