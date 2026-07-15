const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const LOGO_URL = "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/801951397_logo-.jpg";

const NAV_LINKS = [
{ label: 'Home', href: '#home' },
{ label: 'Services', href: '#services' },
{ label: 'Packages', href: '#packages' },
{ label: 'Gallery', href: '#gallery' },
{ label: 'Why Us', href: '#why-us' },
{ label: 'Reviews', href: '#reviews' },
{ label: 'FAQ', href: '#faq' },
{ label: 'Contact', href: '#contact' }];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
    scrolled ?
    'bg-obsidian/90 backdrop-blur-xl border-b border-black/5 shadow-sm py-3' :
    'bg-transparent py-5'}`
    }>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src={LOGO_URL} alt="Tim's Auto Detailing" className="h-10 w-10 rounded-full object-cover" />
          <span className="font-heading font-bold text-gray-900 text-lg hidden sm:block">
            TIM'S AUTO DETAILING
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) =>
          <a
            key={link.href}
            href={link.href}
            className="text-sm text-steel hover:text-gray-900 transition-colors duration-300 tracking-wide">
            
              {link.label}
            </a>
          )}
          <a
            href="#contact"
            className="ml-4 px-6 py-2.5 bg-electric text-white text-sm font-semibold rounded-full hover:bg-electric/90 hover:shadow-lg hover:shadow-electric/25 transition-all duration-300">
            
            Get Free Quote
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-gray-900 p-2"
          aria-label="Toggle menu">
          
          {mobileOpen ? <X size={24} className="text-[hsl(var(--background))]" /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen &&
      <div className="lg:hidden bg-obsidian/95 backdrop-blur-xl border-t border-black/5 mt-2 shadow-lg">
          <div className="flex flex-col py-4 px-6 gap-1">
            {NAV_LINKS.map((link) =>
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="text-steel hover:text-gray-900 py-3 border-b border-black/5 transition-colors">
            
                {link.label}
              </a>
          )}
            <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-6 py-3 bg-electric text-white text-center font-semibold rounded-full">
            
              Get Free Quote
            </a>
          </div>
        </div>
      }
    </nav>);

}