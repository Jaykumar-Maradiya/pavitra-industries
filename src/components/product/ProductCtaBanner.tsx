import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import { email } from '@/data/site-data';

interface ProductCtaBannerProps {
  title?: string;
  description?: string;
}

export function ProductCtaBanner({
  title = 'Need Help Selecting the Right Motor?',
  description = 'We’ll help you choose the best-fit motor for your industrial application.',
}: ProductCtaBannerProps) {
  return (
    <section className="site-container py-12 md:py-20 overflow-hidden">
      <motion.div
        className="relative overflow-hidden rounded-2xl bg-[#CFE3F7] px-6 py-12 text-[#111111] shadow-xl md:px-12 md:py-16"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Subtle decorative background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(61,220,151,0.12),transparent_50%)]" />

        <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Text */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3DDC97]">
              Technical Consultation & Support
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#111111]/80 sm:text-base">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="tel:+919724925394"
                data-testid="product-call-now"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#3DDC97] px-6 py-3 text-sm font-semibold text-[#111111] shadow-sm transition hover:bg-[#111111] hover:text-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#3DDC97] focus:ring-offset-2 focus:ring-offset-[#CFE3F7]"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#111111]/30 bg-[#FFFFFF]/75 px-6 py-3 text-sm font-semibold text-[#111111] transition hover:bg-[#111111] hover:text-[#FFFFFF]/80 hover:border-[#3DDC97] focus:outline-none focus:ring-2 focus:ring-[#3DDC97]"
              >
                <Mail className="h-4 w-4" /> Email Us <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Direct Contact List */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#111111]/15 bg-[#FFFFFF]/90 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#3DDC97]">
                Direct Contact Lines
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href="tel:+919724925394"
                    className="flex items-center gap-3 text-[#111111]/85 transition hover:text-[#111111] hover:underline"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3DDC97]/25 text-[#111111]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">+91 97249 25394</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919904860464"
                    className="flex items-center gap-3 text-[#111111]/85 transition hover:text-[#111111] hover:underline"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3DDC97]/25 text-[#111111]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">+91 99048 60464</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919925779053"
                    className="flex items-center gap-3 text-[#111111]/85 transition hover:text-[#111111] hover:underline"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3DDC97]/25 text-[#111111]">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium">+91 99257 79053</span>
                  </a>
                </li>
                <li className="pt-2 border-t border-[#111111]/15">
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-3 text-[#111111]/85 transition hover:text-[#111111] hover:underline"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3DDC97]/25 text-[#111111]">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium truncate">{email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
