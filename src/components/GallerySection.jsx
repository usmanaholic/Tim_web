const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const GALLERY_ITEMS = [
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/ba19f0599_562459780_17849260170573818_4777811435254973115_n.jpg", cat: 'Exterior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/4975d0bec_562870274_17849260197573818_3048805987851299626_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/0adf1f467_563490682_17849260188573818_6553298468463487781_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/aff210bfd_562568369_17849260161573818_2609635847621457803_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/e845e2a01_563936737_17849260152573818_8575014029306138642_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/0fd630362_562799130_17849260143573818_3808787884266490072_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/05b64930d_562963018_17849260134573818_7191541091254501712_n.jpg", cat: 'Exterior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/50f44b60b_563381731_17849260110573818_8196531632969010022_n.jpg", cat: 'Exterior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/d6bfe93c5_563398899_17849260122573818_7169795891298892764_n.jpg", cat: 'Exterior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/73a64583a_563111626_17849260101573818_7954445310630517491_n.jpg", cat: 'Exterior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/080595215_563723120_17849260080573818_6291773580792472299_n.jpg", cat: 'Trucks' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/1f1921a33_553332790_17845904325573818_398056390985380179_n.jpg", cat: 'Trucks' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/020e58be9_553364603_17845904334573818_7676591929836887049_n.jpg", cat: 'Trucks' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/8d754fca8_552460767_17845904316573818_192343967824073319_n.jpg", cat: 'Trucks' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/d43ba8521_553261559_17845904301573818_4774695968611535085_n.jpg", cat: 'Exterior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/01f060a27_559570609_17847967566573818_7403668873645219280_n.jpg", cat: 'Cars' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/c559cec03_558018659_17847967539573818_3836243797078690471_n.jpg", cat: 'Cars' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/5dbc4b86a_558958983_17847967521573818_7416610595037356104_n.jpg", cat: 'Cars' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/617f33563_560444419_17847967557573818_4043456279983841002_n.jpg", cat: 'Cars' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/1bb68db0e_558153131_17847967512573818_805089029552521121_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/5bf9b203f_558904921_17847967491573818_3872721606525621507_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/56b34f33f_560557369_17847967479573818_474625382254790096_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/34918b657_558405760_17847967461573818_8439787643228383290_n.jpg", cat: 'Interior' },
{ src: "https://media.db.com/images/public/user_6a5146625804ab34ca2db18e/7b677e9c3_558906173_17847967443573818_5067956321155898679_n.jpg", cat: 'Interior' }];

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