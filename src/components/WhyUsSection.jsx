import React from 'react';
import { motion } from 'framer-motion';
import { Truck, FlaskConical, Eye, DollarSign, MapPin, CalendarCheck, Wrench, ThumbsUp } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const REASONS = [
{ icon: Truck, title: 'Fully Mobile' },
{ icon: FlaskConical, title: 'Premium Products' },
{ icon: Eye, title: 'Attention to Detail' },
{ icon: DollarSign, title: 'Affordable Packages' },
{ icon: MapPin, title: 'Locally Owned' },
{ icon: CalendarCheck, title: 'Flexible Scheduling' },
{ icon: Wrench, title: 'Professional Equipment' },
{ icon: ThumbsUp, title: 'Satisfaction Guaranteed' }];

export default function WhyUsSection() {
  const ref = useScrollReveal();

  return (
    <section id="why-us" className="py-24 bg-carbon relative">
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">The Difference</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            Why Choose Us
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map(({ icon: Icon, title }) =>
          <motion.div
            key={title}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass rounded-2xl p-8 text-center cursor-default group">
            
              <div className="w-14 h-14 rounded-xl bg-electric/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-electric/20 transition-colors">
                <Icon size={28} className="text-electric" />
              </div>
              <h3 className="font-heading font-bold text-gray-900">{title}</h3>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}