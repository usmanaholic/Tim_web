import React from 'react';
import { motion } from 'framer-motion';
import { Truck, FlaskConical, Heart, Eye } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const TRUST_ITEMS = [
  { icon: Truck, title: '100% Mobile Service', desc: 'We come to you — home, office, or anywhere.' },
  { icon: FlaskConical, title: 'Professional Products', desc: 'Only premium detailing chemicals and tools.' },
  { icon: Heart, title: 'Customer Satisfaction', desc: 'Every detail matters to us, every time.' },
  { icon: Eye, title: 'Attention to Detail', desc: 'We treat every vehicle like our own.' },
];

export default function TrustSection() {
  const ref = useScrollReveal();

  return (
    <section id="trust" className="py-24 bg-obsidian relative">
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-carbon/50 to-obsidian" />
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_ITEMS.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="glass rounded-2xl p-8 text-center group cursor-default"
            >
              <div className="w-14 h-14 rounded-xl bg-electric/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-electric/20 transition-colors">
                <Icon size={28} className="text-electric" />
              </div>
              <h3 className="font-heading font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-steel text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}