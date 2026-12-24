'use client';

import { motion } from 'framer-motion';
import { Globe2 } from 'lucide-react';
import { img } from '@/data/site-data';

export function HomeGlobalReach() {
  return (
    <section className="industrial-grid bg-[#F5F5F0] py-20 text-[#14213D] md:py-28 border-t border-[#14213D]/10 overflow-hidden">
      <div className="site-container grid gap-14 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="section-kicker !text-[#14213D]/70">Global reach</p>
          <h2 className="section-title !text-[#14213D]">We Export Across the Globe</h2>
          <p className="body-copy !text-[#14213D]/80">
            Our motors are trusted and used in Europe, Africa and Russia. We meet strict deadlines and quality standards, building long-lasting relationships with our global clients.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            {['Europe', 'Africa', 'Russia'].map((item, idx) => (
              <motion.span
                key={item}
                className="border border-[#14213D]/25 bg-white hover:bg-[#14213D] hover:text-[#DFFF4F] hover:border-[#14213D] px-5 py-3 text-sm font-semibold transition-colors duration-200 cursor-default"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="relative flex items-center justify-center p-4"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <img
            src={img('2025-05--Africa-3.png')}
            alt="Pavitra Industries exports"
            className="max-h-[330px] w-full object-contain"
          />
          <Globe2 className="absolute right-7 top-7 text-[#14213D]/60" size={36} />
        </motion.div>
      </div>
    </section>
  );
}
