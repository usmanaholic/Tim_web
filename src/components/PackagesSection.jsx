import React from 'react';
import { motion } from 'framer-motion';
import { Check, Crown } from 'lucide-react';
import useScrollReveal from '@/hooks/useScrollReveal';

const PACKAGES = [
{
  name: 'Bronze',
  carPrice: '$75',
  truckPrice: '$95',
  features: ['Hand Wash', 'Wheel & Tire Cleaning', 'Tire Shine', 'Exterior Windows', 'Spray Wax', 'Quick Interior Vacuum', 'Dash Wipe Down'],
  highlighted: false
},
{
  name: 'Silver',
  carPrice: '$150',
  truckPrice: '$170',
  features: ['Everything in Bronze plus:', 'Complete Interior Vacuum', 'Steam Cleaning', 'Door Jambs', 'Plastic Cleaning', 'Cup Holder Detailing', 'Interior Windows', 'Light Stain Treatment'],
  highlighted: false
},
{
  name: 'Gold',
  carPrice: '$200',
  truckPrice: '$220',
  features: ['Everything in Silver plus:', 'Clay Bar Treatment', 'Premium Paint Sealant', 'Wheel Wells', 'Trim Dressing', 'Seat Shampoo', 'Leather Conditioning', 'Full Interior Detail', 'Complete Exterior Detail'],
  highlighted: true
},
{
  name: 'VIP',
  carPrice: '$450',
  truckPrice: '$550+',
  features: ['Everything in Gold plus:', 'One-Step Paint Correction', '1-Year Ceramic Coating', 'Engine Bay Detail', 'Headlight Restoration', 'Iron Decontamination', 'Premium Inspection', 'Free Maintenance Wash'],
  highlighted: false
}];

export default function PackagesSection() {
  const ref = useScrollReveal();

  return (
    <section id="packages" className="py-24 bg-obsidian relative">
      <div ref={ref} className="reveal-up max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">Pricing</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            Detailing Packages
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) =>
          <motion.div
            key={pkg.name}
            whileHover={{ y: -8 }}
            className={`relative rounded-2xl p-[1px] ${
            pkg.highlighted ? 'gold-glow border-2 border-electric' : 'border border-black/10'}`
            }>
            
              {pkg.highlighted &&
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-electric rounded-full text-xs font-heading font-bold text-white flex items-center gap-1.5 z-10">
                  <Crown size={12} />
                  MOST POPULAR
                </div>
            }
              <div className={`rounded-2xl p-6 h-full flex flex-col ${
            pkg.highlighted ? 'bg-carbon' : 'bg-carbon/60'}`
            }>
                <h3 className="font-heading font-bold text-gray-900 text-xl mb-4">{pkg.name}</h3>
                <p className="text-steel text-xs uppercase tracking-wider mb-2">Starting at</p>
                <div className="mb-1">
                  <span className="text-3xl font-heading font-extrabold text-gray-900">{pkg.carPrice}</span>
                  <span className="text-steel text-sm ml-2">Cars</span>
                </div>
                <div className="mb-6">
                  <span className="text-xl font-heading font-bold text-steel">{pkg.truckPrice}</span>
                  <span className="text-steel text-sm ml-2">Trucks & SUVs</span>
                </div>

                <div className="flex-1 space-y-3 mb-6">
                  {pkg.features.map((f, i) =>
                <div key={i} className="flex items-start gap-2">
                      {i === 0 && f.includes('Everything') ?
                  <span className="text-electric text-xs font-semibold">{f}</span> :

                  <>
                          <Check size={14} className="text-electric mt-0.5 flex-shrink-0" />
                          <span className="text-steel text-sm">{f}</span>
                        </>
                  }
                    </div>
                )}
                </div>

                <a
                href="#contact"
                className={`w-full py-3 rounded-full text-center font-heading font-bold text-sm transition-all duration-300 block ${
                pkg.highlighted ?
                'bg-electric text-white hover:shadow-lg hover:shadow-electric/30' :
                'border border-black/10 text-gray-900 hover:bg-black/5'}`
                }>
                
                  GET QUOTE
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}