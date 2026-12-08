import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function BannerPromotion() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <Link
        to="/shop?sub=Lips"
        className="block relative group w-full cursor-pointer"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-full aspect-video md:aspect-21/9 overflow-hidden bg-[#FDF2F8]"
        >
          {/* Solid Pink Promotional Banner Image */}
          <img
            src="https://res.cloudinary.com/wtbwxhmc/image/upload/f_auto,q_auto/v1793180291/Gemini_Generated_Image_4je9xr4je9xr4je9_w5rj3m.jpg"
            alt="White Birch Beauty Waterproof Lipgloss"
            decoding="async"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
          />

          {/* Subtle Hover Dark Overlay */}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

          {/* Subtle Bottom-Right Hover CTA Pill */}
          <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-8 z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-black px-4 py-2 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] shadow-md">
              Explore Lip Collection <ArrowUpRight className="w-3.5 h-3.5 text-[#CB006B]" />
            </span>
          </div>
        </motion.div>
      </Link>
    </section>
  );
}