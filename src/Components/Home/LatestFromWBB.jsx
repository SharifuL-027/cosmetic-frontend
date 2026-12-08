import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, ArrowUpRight } from 'lucide-react';

const highlights = [
  'Weightless, breathable textures crafted for all-day comfort',
  'Rich, true-to-tone pigments with smudge & transfer resistance',
  'Dermatologist-tested, skin-loving, and 100% cruelty-free formulas',
];

export default function LatestFromWBB() {
  return (
    <section className="w-full bg-white py-20 md:py-28 border-t border-gray-100 overflow-hidden">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Editorial Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-3xl bg-[#F9F9F9] border border-gray-200 shadow-sm group">
              <img
                src="https://res.cloudinary.com/wtbwxhmc/image/upload/f_auto,q_auto/v1796711678/Product_in_commercial_presentation_64689ada_skd4xx.jpg"
                alt="The latest from White Birch Beauty"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
              />

              {/* Subtle Top-Left Tag */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-black/90 backdrop-blur-xs text-white px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#f50083]" />
                <span className="text-[10px] poppins-bold uppercase tracking-[0.2em]">
                  New Editorial Release
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Product Praise & Storytelling Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <span className="text-[11px] poppins-bold uppercase tracking-[0.28em] text-[#CB006B]">
              Refined Artistry &amp; Performance
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl poppins-bold-italic tracking-tight text-black uppercase leading-[1.15]">
              The latest from{' '}
              <span className="text-[#CB006B]">White Birch Beauty</span>
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-gray-600 poppins-normal">
              Designed to celebrate effortless elegance, every creation in our
              latest collection blends studio-grade performance with silky,
              skin-nourishing care. From luminous 24-hour foundations and
              velvety kissproof lip liners to waterproof eye essentials, White
              Birch Beauty delivers pure, buildable radiance that feels just as
              extraordinary as it looks.
            </p>

            {/* Key Product Praise Points */}
            <ul className="mt-6 space-y-3 border-t border-gray-100 pt-6">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-xs sm:text-sm poppins-medium text-gray-800"
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#CB006B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-black hover:bg-[#CB006B] text-white px-8 py-3.5 text-xs poppins-bold uppercase tracking-[0.2em] transition-colors duration-300"
              >
                <span>Explore The Collection</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 border border-gray-300 hover:border-black text-black px-6 py-3.5 text-xs poppins-bold uppercase tracking-[0.2em] transition-colors duration-300"
              >
                <span>Our Story</span>
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}