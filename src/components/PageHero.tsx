'use client';

import { img } from '@/data/site-data';

export function PageHero({ label, title, image }: { label: string; title: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#14213D] py-20 text-[#F5F5F0] md:py-28">
      {image && <img src={img(image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
      <div className="absolute inset-0 bg-gradient-to-r from-[#14213D] via-[#14213D]/85 to-[#14213D]/40" />
      <div className="site-container relative">
        <p className="section-kicker !text-[#DFFF4F]">{label}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight md:text-6xl text-[#F5F5F0]">{title}</h1>
        <div className="mt-7 h-1 w-16 bg-[#DFFF4F]" />
      </div>
    </section>
  );
}
