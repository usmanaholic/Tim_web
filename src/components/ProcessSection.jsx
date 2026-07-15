import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, MapPin, Wrench, Sparkles } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const STEPS = [
{ icon: MessageSquare, step: '01', title: 'Request a Quote', desc: 'Tell us about your vehicle and choose your package.' },
{ icon: MapPin, step: '02', title: 'We Come To You', desc: 'We arrive at your preferred location, fully equipped.' },
{ icon: Wrench, step: '03', title: 'Professional Detail', desc: 'Your vehicle receives meticulous, premium care.' },
{ icon: Sparkles, step: '04', title: 'Enjoy Your Like-New Vehicle', desc: 'Drive away in a showroom-quality ride.' }];

export default function ProcessSection() {
  const ref = useScrollReveal();

  return (
    <section className="py-24 bg-obsidian relative">
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest mb-3 uppercase text-sm">HOW IT WORKS</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            Our Process
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map(({ icon: Icon, step, title, desc }, i) =>
          <div key={step} className="relative">
              {i < STEPS.length - 1 &&
            <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-electric/30 to-transparent" />
            }
              <motion.div
              whileHover={{ y: -6 }}
              className="relative text-center">
              
                <div className="w-20 h-20 rounded-2xl bg-electric/10 border border-electric/20 flex items-center justify-center mx-auto mb-5">
                  <Icon size={32} className="text-electric" />
                </div>
                <span className="text-electric/40 font-heading font-extrabold text-5xl absolute top-0 right-4 lg:right-2">{step}</span>
                <h3 className="font-heading font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-steel text-sm leading-relaxed">{desc}</p>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>);

}