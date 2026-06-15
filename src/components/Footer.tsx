import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-brand-text text-white/90 pt-16 pb-12 border-t border-brand-primary/20 relative overflow-hidden">
      
      {/* Visual neon grid background highlights */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Links Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Company Intro (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center space-x-2.5">
              <Logo variant="horizontal" size={44} lightText={true} />
            </div>

            <p className="text-xs text-white/70 max-w-sm leading-relaxed font-sans">
              Spectral Oscillation Network for Acoustic Resonance Interpretation & Signal Analysis (SONARIS). Empowering ordinary people with instant diagnostic clarity to save money, avoid scams, and repair gadgets with unwavering confidence.
            </p>
          </div>

          {/* Quick links Grid (row of lists - 3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-accent">
              Platform Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li><a href="#home" className="hover:text-brand-secondary transition-colors">Home Dashboard</a></li>
              <li><a href="#how-it-works" className="hover:text-brand-secondary transition-colors">How It Works</a></li>
              <li><a href="#supported-devices" className="hover:text-brand-secondary transition-colors">Supported Devices</a></li>
              <li><a href="#faq" className="hover:text-brand-secondary transition-colors">FAQ accordion</a></li>
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-accent">
              Platform Contact
            </h4>
            <ul className="space-y-3.5 text-xs text-white/75 font-sans leading-relaxed">
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-brand-secondary shrink-0" />
                <span className="truncate">anshchaurasia302@gmail.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4.5 h-4.5 text-brand-secondary shrink-0" />
                <span>+91 82527 59869</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-brand-secondary shrink-0 mt-0.5" />
                <span>
                  Gomti nagar lucknow india
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Rights row */}
        <div className="pt-8 flex flex-col md:flex-row justify-end items-center gap-4 text-xs text-white/60 font-mono">
          <div className="flex items-center space-x-4">
            <span>Bridges Google Gemini 3.5</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
