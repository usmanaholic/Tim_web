const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { ChevronUp } from 'lucide-react';

const LOGO_URL = "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/801951397_logo-.jpg";

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_LINKS = [
  'Exterior Hand Wash', 'Interior Cleaning', 'Ceramic Coating',
  'Paint Correction', 'Engine Bay Cleaning', 'Headlight Restoration',
];

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={LOGO_URL} alt="Tim's Auto Detailing" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-heading font-bold text-gray-900">TIM'S AUTO DETAILING</span>
            </div>
            <p className="text-steel text-sm leading-relaxed mb-4">
              Professional mobile auto detailing in Seneca, South Carolina. We come to you.
            </p>
            <p className="text-electric font-heading text-sm font-semibold">Drive Clean. Drive Proud.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 mb-4">Quick Links</h4>
            <div className="space-y-2">
              {QUICK_LINKS.map(link => (
                <a key={link.href} href={link.href} className="block text-steel text-sm hover:text-electric transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 mb-4">Services</h4>
            <div className="space-y-2">
              {SERVICE_LINKS.map(s => (
                <a key={s} href="#services" className="block text-steel text-sm hover:text-electric transition-colors">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-gray-900 mb-4">Contact</h4>
            <div className="space-y-2 text-steel text-sm">
              <p>Seneca, South Carolina</p>
              <a href="mailto:tweathers92@icloud.com" className="hover:text-electric transition-colors block">tweathers92@icloud.com</a>
              <p>Mon – Sat: 8AM – 6PM</p>
            </div>
            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-steel hover:text-electric hover:border-electric/30 transition-all"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-steel hover:text-electric hover:border-electric/30 transition-all"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-steel/60 text-xs">
            © {new Date().getFullYear()} Tim's Auto Detailing LLC. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-steel hover:text-electric hover:border-electric/30 transition-all"
            aria-label="Back to top"
          >
            <ChevronUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}