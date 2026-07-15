import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const REVIEWS = [
{
  name: 'Marcus D.',
  location: 'Seneca, SC',
  text: 'Tim did an incredible job on my truck. It looked brand new when he was finished. The interior was spotless and the exterior had a mirror-like shine. Highly recommend!',
  rating: 5
},
{
  name: 'Sarah W.',
  location: 'Clemson, SC',
  text: 'Best detailing service in the area. Tim is professional, on time, and his attention to detail is unmatched. My car has never looked this good — even when I bought it new.',
  rating: 5
},
{
  name: 'James T.',
  location: 'Seneca, SC',
  text: 'I had pet hair everywhere in my SUV and Tim got every last bit out. The convenience of mobile service is a game changer. Will definitely be a regular customer.',
  rating: 5
},
{
  name: 'Emily R.',
  location: 'Anderson, SC',
  text: 'The ceramic coating Tim applied is phenomenal. Water beads right off and my paint looks incredible months later. Worth every penny of the VIP package.',
  rating: 5
}];

export default function ReviewsSection() {
  const ref = useScrollReveal();
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % REVIEWS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);

  return (
    <section id="reviews" className="py-24 bg-obsidian relative">
      <div ref={ref} className="reveal-up max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest mb-3 uppercase text-2xl">TESTIMONIALS</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            What Our Customers Say
          </h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl p-8 lg:p-12 text-center">
              
              <Quote size={40} className="text-electric/30 mx-auto mb-6" />
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: REVIEWS[current].rating }).map((_, i) =>
                <Star key={i} size={20} className="text-electric fill-electric" />
                )}
              </div>
              <p className="text-gray-900 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                "{REVIEWS[current].text}"
              </p>
              <div>
                <p className="font-heading font-bold text-gray-900">{REVIEWS[current].name}</p>
                <p className="text-steel text-sm">{REVIEWS[current].location}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-steel hover:text-gray-900 hover:border-electric/30 transition-all">
              
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {REVIEWS.map((_, i) =>
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                i === current ? 'bg-electric w-6' : 'bg-black/10'}`
                } />

              )}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-steel hover:text-gray-900 hover:border-electric/30 transition-all">
              
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>);

}