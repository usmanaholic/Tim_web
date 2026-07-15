import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Armchair, Layers, ShieldCheck, Diamond, CircleDot, PaintBucket, Lightbulb, Settings, Wind, Leaf, RefreshCw } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const SERVICES = [
  { icon: Droplets, name: 'Exterior Hand Wash', desc: 'Careful hand wash using pH-balanced soap' },
  { icon: Armchair, name: 'Interior Deep Cleaning', desc: 'Thorough interior vacuum and surface cleaning' },
  { icon: Layers, name: 'Clay Bar Treatment', desc: 'Remove contaminants for a glass-smooth finish' },
  { icon: ShieldCheck, name: 'Paint Sealant', desc: 'Long-lasting protection against the elements' },
  { icon: Diamond, name: 'Ceramic Coating', desc: 'Professional-grade ceramic protection' },
  { icon: CircleDot, name: 'Wheel Cleaning', desc: 'Brake dust and grime removal' },
  { icon: PaintBucket, name: 'Trim Dressing', desc: 'Restore faded trim to showroom condition' },
  { icon: Lightbulb, name: 'Headlight Restoration', desc: 'Clear, bright headlights for safety' },
  { icon: Settings, name: 'Engine Bay Cleaning', desc: 'Detailed engine compartment cleaning' },
  { icon: Wind, name: 'Steam Cleaning', desc: 'Deep sanitization with pressurized steam' },
  { icon: Leaf, name: 'Odor Removal', desc: 'Eliminate stubborn interior odors' },
  { icon: RefreshCw, name: 'Maintenance Washes', desc: 'Keep your detail looking fresh' },
];

export default function ServicesSection() {
  const ref = useScrollReveal();

  return (
    <section id="services" className="py-24 bg-carbon relative">
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">What We Offer</p>
          <h2 className="font-heading font-extrabold text-gray-900 text-3xl lg:text-4xl" style={{ letterSpacing: '-0.03em' }}>
            Our Services
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {SERVICES.map(({ icon: Icon, name, desc }) => (
            <motion.div
              key={name}
              whileHover={{ y: -4 }}
              className="group bg-carbon border border-black/5 rounded-xl p-6 hover:border-electric/20 transition-all duration-300 cursor-default"
            >
              <Icon size={24} className="text-electric mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-heading font-bold text-gray-900 text-sm mb-1">{name}</h3>
              <p className="text-steel text-xs leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}