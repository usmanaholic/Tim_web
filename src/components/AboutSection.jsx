const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import useScrollReveal from '@/hooks/useScrollReveal';

const ABOUT_IMG = "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/80b163190_561831785_17849260179573818_7167930431932435998_n.jpg";

export default function AboutSection() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-24 bg-obsidian relative">
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden">
              <img
                src={ABOUT_IMG}
                alt="Freshly detailed vehicle interior"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-electric/20 rounded-2xl" />
          </div>

          {/* Text */}
          <div>
            <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">Our Story</p>
            <h2 className="font-heading font-extrabold text-gray-900 text-3xl lg:text-4xl mb-6 leading-tight" style={{ letterSpacing: '-0.03em' }}>
              About Tim's<br />Auto Detailing
            </h2>
            <p className="text-steel leading-relaxed mb-6">
              Tim's Auto Detailing LLC is a locally owned mobile detailing business proudly serving Seneca, South Carolina. Whether it's a quick maintenance wash or a full showroom-quality detail, every vehicle receives professional care using premium products and meticulous attention to detail.
            </p>
            <p className="text-steel leading-relaxed mb-8">
              We believe detailing isn't just about cleaning — it's about protecting your investment and making your vehicle look its absolute best.
            </p>
            <a
              href="#contact"
              className="inline-flex px-8 py-4 bg-electric text-white font-heading font-bold rounded-full hover:shadow-2xl hover:shadow-electric/30 hover:scale-105 transition-all duration-300 text-sm tracking-wide"
            >
              BOOK YOUR DETAIL
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}