
import React from 'react';
import { Building, Mail, Phone, MessageCircle, Heart, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { View } from '../types';

interface FooterProps {
  onNavigate: (view: View) => void;
  theme: 'light' | 'dark';
}

const Footer: React.FC<FooterProps> = ({ onNavigate, theme }) => {
  const footerBg = theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
  const textPrimary = theme === 'dark' ? 'text-white' : 'text-slate-900';
  const textSecondary = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';

  return (
    <footer className={`border-t pt-16 pb-8 mt-12 transition-colors ${footerBg}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="bg-indigo-600 p-2 rounded-lg shadow-indigo-200 shadow-lg">
                <Building className="text-white w-5 h-5" />
              </div>
              <h2 className={`text-xl font-bold tracking-tight ${textPrimary}`}>Kirayedar</h2>
            </div>
            <p className={`${textSecondary} text-sm leading-relaxed`}>
              India's most trusted platform for direct room rentals. No brokers, no hidden fees. Just direct connections between landlords and tenants.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`${textPrimary} font-bold uppercase text-xs tracking-widest mb-6`}>Quick Links</h3>
            <ul className="space-y-4">
              <li><button onClick={() => onNavigate('home')} className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Browse Rooms</button></li>
              <li><button onClick={() => onNavigate('post')} className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Post Your Ad</button></li>
              <li><button onClick={() => onNavigate('my-listings')} className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Manage My Ads</button></li>
              <li><button onClick={() => onNavigate('settings')} className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Personal Notebook</button></li>
            </ul>
          </div>

          {/* Popular Areas (India) */}
          <div>
            <h3 className={`${textPrimary} font-bold uppercase text-xs tracking-widest mb-6`}>Popular Areas</h3>
            <ul className="space-y-4">
              <li><a href="#" className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Gurgaon, NCR</a></li>
              <li><a href="#" className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>HSR Layout, Bangalore</a></li>
              <li><a href="#" className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Powai, Mumbai</a></li>
              <li><a href="#" className={`${textSecondary} hover:text-indigo-600 text-sm font-medium transition-colors`}>Jubilee Hills, Hyderabad</a></li>
            </ul>
          </div>

          {/* Contact Support */}
          <div>
            <h3 className={`${textPrimary} font-bold uppercase text-xs tracking-widest mb-6`}>Contact Support</h3>
            <ul className="space-y-4">
              <li className={`flex items-center gap-3 ${textSecondary} text-sm font-medium`}>
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                  <Phone className="w-4 h-4" />
                </div>
                +91 86074 42912 (Shankar)
              </li>
              <li className={`flex items-center gap-3 ${textSecondary} text-sm font-medium`}>
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                  <Mail className="w-4 h-4" />
                </div>
                support@kirayedar.in
              </li>
              <li className={`flex items-center gap-3 ${textSecondary} text-sm font-medium`}>
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                  <MessageCircle className="w-4 h-4" />
                </div>
                Live Chat (10AM - 6PM)
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={`pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 ${theme === 'dark' ? 'border-slate-800' : 'border-slate-100'}`}>
          <p className="text-slate-400 text-xs font-medium">
            &copy; {new Date().getFullYear()} Kirayedar. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs font-medium flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> in India
          </p>
          <div className="flex gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
