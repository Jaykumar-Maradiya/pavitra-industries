'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, HelpCircle } from 'lucide-react';
import { img } from '@/data/site-data';

export function FaqHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0F1E36] text-[#F8F9FA] min-h-[340px] sm:min-h-[400px] flex items-center justify-center">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.05, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          src={img('2025-05--pavitrA-1-scaled.webp')}
          alt="Pavitra Industries Electric & Vibratory Motor Manufacturing"
          className="h-full w-full object-cover object-center lg:object-bottom"
        />
        <div className="absolute inset-0 bg-[#0F1E36]/70 sm:bg-[#0F1E36]/65 backdrop-blur-[1px]" />
      </div>

      <div className="site-container relative z-10 py-16 sm:py-20 text-center">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#F8F9FA]/75 mb-4">
          <Link href="/" className="hover:text-[#D97706] transition-colors">Home</Link>
          <ChevronRight size={14} className="text-[#F8F9FA]/50" />
          <span className="text-[#D97706] font-medium">FAQs</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full bg-[#F8F9FA]/10 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[#F8F9FA] mb-3 border border-[#D97706]/30"
        >
          <HelpCircle size={14} className="text-[#D97706]" />
          <span>Knowledge & Technical Support Hub</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#F8F9FA] drop-shadow-lg"
        >
          Frequently Asked Questions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#F8F9FA]/85 leading-relaxed font-medium"
        >
          Expert technical answers to common questions about industrial electric motors, unbalance vibratory motors, cooling tower motors, brake motors, selection formulas, and preventive maintenance.
        </motion.p>
      </div>
    </section>
  );
}
