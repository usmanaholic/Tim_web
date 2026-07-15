import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Lightbulb, Diamond, Dog, CloudRain } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const ADDONS = [
{ icon: Settings, name: 'Engine Bay Cleaning', price: '$20' },
{ icon: Lightbulb, name: 'Headlight Restoration', price: '$45' },
{ icon: Diamond, name: 'Ceramic Coating', price: 'Starting at $100' },
{ icon: Dog, name: 'Pet Hair Removal', price: 'Starting at $30' },
{ icon: CloudRain, name: 'Mud Removal', price: 'Starting at $25' }];

export default function AddOnsSection() {
  const ref = useScrollReveal();

  return (
    <section className="py-20 bg-carbon relative">
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">Extras</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            Add-On Services
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ADDONS.map(({ icon: Icon, name, price }) =>
          <motion.div
            key={name}
            whileHover={{ y: -4 }}
            className="glass rounded-xl p-6 text-center cursor-default">
            
              <Icon size={24} className="text-electric mx-auto mb-3" />
              <h3 className="font-heading font-bold text-gray-900 text-sm mb-2">{name}</h3>
              <p className="text-electric font-heading font-semibold text-sm">{price}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}