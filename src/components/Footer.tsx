import React, { useState } from 'react';
import { Cpu, ShieldCheck, Mail, HelpCircle, PhoneCall, Download, BookOpen } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (category: string) => void;
  categories: string[];
}

export default function Footer({ onSelectCategory, categories }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-white border-t border-gray-200 text-gray-500 font-sans mt-20">
      
      {/* Branding and Newsletter panel */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          {/* Logo brand */}
          <div className="flex items-center space-x-3">
            <div className="bg-gray-50 p-2.5 rounded-none border border-gray-200">
              <Cpu className="w-5 h-5 text-slate-800" />
            </div>
            <div>
              <span className="font-bold tracking-widest text-slate-950 text-sm">THE RETAIL AUTOMATION</span>
              <span className="text-[9px] block font-bold tracking-widest text-gray-400 uppercase">Enterprise Solutions</span>
            </div>
          </div>

          {/* Core values badges */}
          <div className="flex flex-wrap gap-3 text-[10px] font-bold uppercase tracking-wider text-slate-700">
            <span className="flex items-center bg-white px-3 py-1.5 rounded-none border border-gray-200">
              <ShieldCheck className="w-4 h-4 mr-1.5 text-slate-500" /> 1-Year Warranty
            </span>
            <span className="flex items-center bg-white px-3 py-1.5 rounded-none border border-gray-200">
              <HelpCircle className="w-4 h-4 mr-1.5 text-slate-500" /> Live Hardware Desk
            </span>
          </div>

          {/* Interactive Newsletter */}
          <div>
            <span className="text-[10px] font-bold text-slate-800 uppercase tracking-widest block mb-2">Subscribe to firmware releases</span>
            {newsletterSubscribed ? (
              <span className="text-xs text-emerald-800 font-bold block bg-emerald-50 p-2 border border-emerald-100 rounded-none">
                ✓ Enrolled! You will receive POS updates and hardware catalogs.
              </span>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  required
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="enter.engineer@business.com"
                  className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-none text-xs text-slate-900 placeholder-gray-300 focus:outline-none focus:border-slate-950 font-light"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-800 text-white rounded-none text-xs font-bold uppercase tracking-widest transition-all cursor-pointer border border-slate-950"
                >
                  Join
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Main column layouts */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs">
        
        {/* Solutions column */}
        <div>
          <h4 className="font-bold text-slate-950 uppercase tracking-widest mb-4">Industrial Hardware</h4>
          <ul className="space-y-2 font-light">
            {categories.slice(1).map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => onSelectCategory(cat)}
                  className="hover:text-slate-950 hover:underline transition-colors text-left cursor-pointer"
                >
                  Premium {cat}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={() => onSelectCategory('All')}
                className="hover:text-slate-950 hover:underline transition-colors text-left cursor-pointer"
              >
                Browse All Equipment
              </button>
            </li>
          </ul>
        </div>

        {/* Technical help column */}
        <div>
          <h4 className="font-bold text-slate-950 uppercase tracking-widest mb-4">Support & Downloads</h4>
          <ul className="space-y-2 font-light">
            <li className="flex items-center space-x-2 cursor-pointer hover:text-slate-950 transition-colors">
              <PhoneCall className="w-3.5 h-3.5 text-gray-400" />
              <span>Hotline: +1 (800) 555-AUTO</span>
            </li>
            <li className="flex items-center space-x-2 cursor-pointer hover:text-slate-950 transition-colors">
              <Download className="w-3.5 h-3.5 text-gray-400" />
              <span>Zebra/Epson Drivers</span>
            </li>
            <li className="flex items-center space-x-2 cursor-pointer hover:text-slate-950 transition-colors">
              <BookOpen className="w-3.5 h-3.5 text-gray-400" />
              <span>Integration SDK & API</span>
            </li>
            <li className="flex items-center space-x-2 cursor-pointer hover:text-slate-950 transition-colors">
              <HelpCircle className="w-3.5 h-3.5 text-gray-400" />
              <span>RMA Hardware Repair</span>
            </li>
          </ul>
        </div>

        {/* Global Logistics depots */}
        <div>
          <h4 className="font-bold text-slate-950 uppercase tracking-widest mb-4">Enterprise Hubs</h4>
          <ul className="space-y-3 font-light text-gray-500">
            <li>
              <span className="font-bold text-slate-800 block text-[10px] uppercase tracking-wider">North America Depot</span>
              <span>123 Retail Commerce Way, Suite 400, Chicago, IL 60601</span>
            </li>
            <li>
              <span className="font-bold text-slate-800 block text-[10px] uppercase tracking-wider">Europe Logistics Hub</span>
              <span>45 Automated Terminal, Hall 3B, Frankfurt, Germany</span>
            </li>
          </ul>
        </div>

        {/* Partner badges */}
        <div>
          <h4 className="font-bold text-slate-950 uppercase tracking-widest mb-4">Hardware Partners</h4>
          <p className="mb-4 text-gray-400 leading-relaxed font-light">
            Fully certified direct integrator for Honeywell, Zebra Technologies, Star Micronics, Epson, and Elo Touch Systems.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-none text-[8px] font-bold text-gray-600 tracking-wider">ZEBRA CERTIFIED</span>
            <span className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-none text-[8px] font-bold text-gray-600 tracking-wider">EPSON ELITE</span>
            <span className="bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-none text-[8px] font-bold text-gray-600 tracking-wider">HONEYWELL GOLD</span>
          </div>
        </div>

      </div>

      {/* Corporate disclaimer */}
      <div className="bg-gray-50 py-6 text-center text-[10px] text-gray-400 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2 font-light">
          <span>
            © {new Date().getFullYear()} The Retail Automation Storefront. All rights reserved.
          </span>
          <span className="flex gap-4">
            <span className="hover:text-slate-950 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-950 cursor-pointer">Hardware Warranty</span>
            <span className="hover:text-slate-950 cursor-pointer">SLA Agreement</span>
          </span>
        </div>
      </div>

    </footer>
  );
}
