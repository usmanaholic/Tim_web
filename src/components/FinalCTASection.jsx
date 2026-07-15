const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React from 'react';
import { motion } from 'framer-motion';
import useScrollReveal from '@/hooks/useScrollReveal';

const CTA_VIDEO = "https://media.db.com/videos/public/user_6a5146625804ab34ca2db18e/0f8c00a4c_AQPzxvEnplE6MYWO4-8wCj1HWEYz9RgnEe7D2z6IGZGZfQv8SFrIzkcYS-sqnvRY43Xwx6_1hW2fnumAWcrb_jft2rFkpu1UMLZciEU.mp4";

export default function FinalCTASection() {
  const ref = useScrollReveal();

  return (
    <section className="relative py-32 overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={CTA_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/85 bg-gradient-to-r from-black/95 to-black/80" />

      <div ref={ref} className="reveal-up relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-heading font-extrabold text-white text-3xl lg:text-5xl mb-6 leading-tight" style={{ letterSpacing: '-0.03em' }}>
          Ready To Make Your Vehicle Look Brand New?
        </h2>
        <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Book your next detail today and experience the difference professional detailing makes.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="px-10 py-4 bg-electric text-white font-heading font-bold rounded-full hover:shadow-2xl hover:shadow-electric/30 hover:scale-105 transition-all duration-300 text-sm tracking-wide"
          >
            GET FREE QUOTE
          </a>
          <a
            href="mailto:tweathers92@icloud.com"
            className="px-10 py-4 border border-white/20 text-white font-heading font-bold rounded-full hover:bg-white/5 hover:border-white/40 transition-all duration-300 text-sm tracking-wide"
          >
            EMAIL US
          </a>
        </div>
      </div>
    </section>
  );
}