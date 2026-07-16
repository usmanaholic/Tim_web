const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Car, MapPin, Sparkles, ChevronDown, Check } from 'lucide-react';

const HERO_VIDEO = "https://k9avsy0cdt90rsfb.public.blob.vercel-storage.com/hero_video.mp4";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-4 uppercase">
                Professional Mobile Auto Detailing
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-heading font-extrabold text-white leading-none mb-6"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', letterSpacing: '-0.04em' }}
            >
              YOUR VEHICLE<br />
              <span className="text-electric">DESERVES BETTER.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-white/70 text-lg max-w-xl mb-8 leading-relaxed"
            >
              Premium detailing services delivered directly to your home or workplace in Seneca and surrounding areas.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a
                href="#contact"
                className="px-8 py-4 bg-electric text-white font-heading font-bold rounded-full hover:shadow-2xl hover:shadow-electric/30 hover:scale-105 transition-all duration-300 text-sm tracking-wide"
              >
                GET FREE QUOTE
              </a>
              <a
                href="#packages"
                className="px-8 py-4 border border-white/20 text-white font-heading font-bold rounded-full hover:bg-white/5 hover:border-white/40 transition-all duration-300 text-sm tracking-wide"
              >
                VIEW PACKAGES
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-6"
            >
              {[
                { icon: Star, label: 'Premium Products' },
                { icon: Car, label: 'Cars & Trucks' },
                { icon: MapPin, label: 'Mobile Service' },
                { icon: Sparkles, label: 'Interior & Exterior' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white/70 text-sm">
                  <Icon size={16} className="text-electric" />
                  <span>{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Floating Glass Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="glass-dark rounded-2xl p-8">
              <h3 className="font-heading font-bold text-white text-lg mb-6">Why Tim's Detailing?</h3>
              <div className="space-y-4">
                {[
                  'Mobile Service — We Come To You',
                  'Professional Grade Products',
                  'Satisfaction Guaranteed',
                  'Serving Seneca, SC & Area',
                ].map(item => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-electric/20 flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-electric" />
                    </div>
                    <span className="text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-electric font-heading font-semibold text-sm">Drive Clean. Drive Proud.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <a href="#trust" className="text-white/50 hover:text-electric transition-colors">
          <ChevronDown size={28} />
        </a>
      </motion.div>
    </section>
  );
}