'use client';

import { img } from '@/data/site-data';

export function PageHero({ label, title, image }: { label: string; title: string; image?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#F5F5F5] py-20 text-[#111111] md:py-28">
      {image && <img src={img(image)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F5F5F5]/95 via-[#F5F5F5]/85 to-[#F5F5F5]/45" />
      <div className="site-container relative">
        <p className="section-kicker !text-[#FF000F]">{label}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight md:text-6xl text-[#111111]">{title}</h1>
        <div className="mt-7 h-1 w-16 bg-[#FF000F]" />
      </div>
    </section>
  );
}
