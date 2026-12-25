'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight, HelpCircle } from 'lucide-react';
import { img } from '@/data/site-data';

export function FaqHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F5F5F5] text-[#111111] min-h-[340px] sm:min-h-[400px] flex items-center justify-center">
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
        <div className="absolute inset-0 bg-[#F5F5F5]/85 sm:bg-[#F5F5F5]/80 backdrop-blur-[1px]" />
      </div>

      <div className="site-container relative z-10 py-16 sm:py-20 text-center">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#111111]/75 mb-4">
          <Link href="/" className="hover:text-[#111111] hover:underline transition-colors">Home</Link>
          <ChevronRight size={14} className="text-[#111111]/50" />
          <span className="text-[#FF000F] font-medium">FAQs</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF]/75 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-[#111111] mb-3 border border-[#FF000F]/30"
        >
          <HelpCircle size={14} className="text-[#FF000F]" />
          <span>Knowledge & Technical Support Hub</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-[#111111] "
        >
          Frequently Asked Questions
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#111111]/85 leading-relaxed font-medium"
        >
          Expert technical answers to common questions about industrial electric motors, unbalance vibratory motors, cooling tower motors, brake motors, selection formulas, and preventive maintenance.
        </motion.p>
      </div>
    </section>
  );
}
