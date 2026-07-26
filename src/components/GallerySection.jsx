const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const GALLERY_ITEMS = [
{ src: "https://k9avsy0cdt90rsfb.public.blob.vercel-storage.com/552460767_17845904316573818_192343967824073319_n.jpg", cat: 'Exterior' },
{ src: "https://k9avsy0cdt90rsfb.public.blob.vercel-storage.com/553261559_17845904301573818_4774695968611535085_n.jpg", cat: 'Interior' },
{ src: "https://k9avsy0cdt90rsfb.public.blob.vercel-storage.com/553332790_17845904325573818_398056390985380179_n.jpg", cat: 'Interior' },
{ src: "https://k9avsy0cdt90rsfb.public.blob.vercel-storage.com/563723120_17849260080573818_6291773580792472299_n.jpg", cat: 'Interior' },
];

const FILTERS = ['All', 'Exterior', 'Interior', 'Trucks', 'Cars'];

export default function GallerySection() {
  const ref = useScrollReveal();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.cat === filter);

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const next = () => setLightbox((prev) => (prev + 1) % filtered.length);
  const prev = () => setLightbox((prev) => (prev - 1 + filtered.length) % filtered.length);

  return (
    <section id="gallery" className="py-24 bg-obsidian relative">
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-electric font-heading font-semibold tracking-widest mb-3 uppercase text-sm">OUR WORK</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            Gallery
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {FILTERS.map((f) =>
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full text-sm font-heading font-semibold transition-all duration-300 ${
            filter === f ?
            'bg-electric text-white' :
            'border border-black/10 text-steel hover:border-electric/30 hover:text-gray-900'}`
            }>
            
              {f}
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((item, i) =>
          <motion.div
            key={item.src}
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="break-inside-avoid cursor-pointer group overflow-hidden rounded-xl relative"
            onClick={() => openLightbox(i)}>
            
              <img
              src={item.src}
              alt={`${item.cat} detailing work`}
              className="w-full object-cover group-hover:scale-110 transition-transform duration-700"
              loading="lazy" />
            
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 text-white font-heading font-bold text-sm transition-opacity duration-300">{item.cat}</span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null &&
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={closeLightbox}>
          
            <button onClick={(e) => {e.stopPropagation();closeLightbox();}} className="absolute top-6 right-6 text-white/70 hover:text-white z-50">
              <X size={28} />
            </button>
            <button onClick={(e) => {e.stopPropagation();prev();}} className="absolute left-4 text-white/70 hover:text-white z-50">
              <ChevronLeft size={36} />
            </button>
            <button onClick={(e) => {e.stopPropagation();next();}} className="absolute right-4 text-white/70 hover:text-white z-50">
              <ChevronRight size={36} />
            </button>
            <img
            src={filtered[lightbox]?.src}
            alt="Gallery detail"
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()} />
          
          </motion.div>
        }
      </AnimatePresence>
    </section>);

}