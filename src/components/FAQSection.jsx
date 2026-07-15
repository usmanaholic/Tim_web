import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger } from
'@/components/ui/accordion';
import useScrollReveal from '@/hooks/useScrollReveal';

const FAQS = [
{
  q: "How long does detailing take?",
  a: "It depends on the package and vehicle size. A Bronze wash typically takes 45 minutes to an hour, while a full Gold or VIP detail can take 3\u20135 hours. We\u2019ll give you an accurate time estimate when you book."
},
{
  q: "Do you come to my location?",
  a: "Absolutely! We\u2019re a fully mobile service. We come to your home, office, or any location in the Seneca, SC area. All we need is access to your vehicle."
},
{
  q: "Do I need water or electricity?",
  a: "In most cases, access to a water spigot is helpful but not required. We carry our own water tanks, power supply, and all necessary equipment to complete your detail."
},
{
  q: "What payment methods do you accept?",
  a: "We accept cash, Venmo, Zelle, Cash App, and all major credit and debit cards for your convenience."
},
{
  q: "How often should I detail my vehicle?",
  a: "We recommend a full detail every 3\u20134 months and maintenance washes every 2\u20133 weeks. If your vehicle has a ceramic coating, regular maintenance washes will keep it performing at its best."
}];

export default function FAQSection() {
  const ref = useScrollReveal();

  return (
    <section id="faq" className="py-24 bg-carbon relative">
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
      <div ref={ref} className="reveal-up max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">Questions</p>
          <h2 className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]" style={{ letterSpacing: '-0.03em' }}>
            Frequently Asked
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((faq, i) =>
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="glass rounded-xl px-6 border-none">
            
              <AccordionTrigger className="text-gray-900 font-heading font-semibold text-left hover:no-underline hover:text-electric transition-colors py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-steel leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          )}
        </Accordion>
      </div>
    </section>);

}