import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Award, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { productsData } from '../../data/products';

const BRAND_NAME = 'White Birch Beauty';

const stats = [
  { value: '100%', label: 'Cruelty-Free Formulas' },
  { value: `${productsData.length}+`, label: 'Signature Essentials' },
  { value: '24H', label: 'Long-Lasting Wear' },
  { value: '100%', label: 'Dermatologist Tested' },
];

const values = [
  {
    title: 'Skin-Loving Formulas',
    text: 'Every product is crafted with refined, breathable ingredients that nourish while delivering effortless color payoff.',
    icon: <Sparkles className="h-6 w-6" />,
  },
  {
    title: '100% Cruelty Free',
    text: 'We never test on animals. True luxury beauty is compassionate, ethical, and consciously formulated.',
    icon: <Heart className="h-6 w-6" />,
  },
  {
    title: 'Dermatologist Tested',
    text: 'Clinically reviewed for safety and comfort so every skin tone and type can shine with confidence.',
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: 'Pro Artistry Quality',
    text: 'Engineered for both everyday elegance and studio-grade longevity—from waterproof liners to soft-focus powders.',
    icon: <Award className="h-6 w-6" />,
  },
];

export default function About() {
  return (
    <section className="w-full bg-[#F9F9F9] text-[#111111] py-16 md:py-24 overflow-hidden">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ---------- Header ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] poppins-bold uppercase tracking-[0.3em] text-[#CB006B]">
            Our Heritage &amp; Philosophy
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl poppins-bold-italic tracking-tight uppercase text-black leading-tight">
            Beauty That <span className="text-[#CB006B]">Empowers</span> You
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600">
            {BRAND_NAME} was created with a singular vision — to craft high-performance
            cosmetics and beauty essentials that celebrate natural radiance and
            modern artistry.
          </p>
        </motion.div>

        {/* ---------- Brand Story ---------- */}
        <div className="mt-14 md:mt-20 grid items-center gap-10 lg:gap-16 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-white border border-gray-200 shadow-sm aspect-[4/3]"
          >
            <img
              src="https://res.cloudinary.com/wtbwxhmc/image/upload/f_auto,q_auto/v1796711678/Product_in_commercial_presentation_64689ada_skd4xx.jpg"
              alt="White Birch Beauty Signature Collection"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <span className="absolute top-4 left-4 bg-black text-white text-[10px] poppins-bold uppercase tracking-[0.2em] px-3.5 py-1.5">
              Signature Edition
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] poppins-bold uppercase tracking-[0.25em] text-[#CB006B]">
              The Brand Story
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl poppins-bold-italic uppercase tracking-tight text-black">
              Crafted For Effortless Glamour
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600">
              From ultra-creamy waterproof eye pencils and kissproof lip liners to
              24-hour breathable foundations and restorative jade facial tools,
              every creation in the {BRAND_NAME} catalog is thoughtfully curated
              to elevate your daily ritual.
            </p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600">
              We believe makeup should feel as good as it looks—blending silky,
              weightless textures with rich pigments that stay flawless from morning
              until midnight.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Curated range of face, eye, lip, nail, and skincare tools',
                'Transfer-proof, smudge-resistant, and hydrating formulations',
                'Designed for professional makeup artists and everyday beauty lovers',
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-xs sm:text-sm font-medium text-gray-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#CB006B] text-white">
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* ---------- Mission & Vision ---------- */}
        <div className="mt-14 md:mt-20 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-200 p-8 sm:p-10"
          >
            <span className="text-[10px] poppins-bold uppercase tracking-[0.25em] text-[#CB006B]">
              01 / Purpose
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl poppins-bold-italic uppercase text-black">
              Our Mission
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              To deliver luxurious, reliable, and cruelty-free beauty essentials
              that inspire self-expression and give every individual the confidence
              to glow in their own unique way.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#111111] text-white p-8 sm:p-10 border border-black"
          >
            <span className="text-[10px] poppins-bold uppercase tracking-[0.25em] text-[#f50083]">
              02 / Future
            </span>
            <h3 className="mt-2 text-xl sm:text-2xl poppins-bold-italic uppercase text-white">
              Our Vision
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              To stand as a globally recognized beauty house synonymous with
              timeless elegance, clean innovation, and uncompromised quality across
              every shade and collection.
            </p>
          </motion.div>
        </div>

        {/* ---------- Brand Values ---------- */}
        <div className="mt-16 md:mt-24">
          <div className="text-center mb-10">
            <span className="text-[10px] poppins-bold uppercase tracking-[0.3em] text-[#CB006B]">
              The WBB Standard
            </span>
            <h3 className="mt-2 text-2xl sm:text-3xl poppins-bold-italic uppercase tracking-tight text-black">
              Why Choose {BRAND_NAME}
            </h3>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white border border-gray-200 p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#CB006B]"
              >
                <div className="mx-auto flex h-13 w-13 items-center justify-center rounded-full bg-[#CB006B]/10 text-[#CB006B]">
                  {item.icon}
                </div>
                <h4 className="mt-4 text-sm poppins-bold uppercase tracking-wider text-black">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-gray-600">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ---------- Stats Bar ---------- */}
        <div className="mt-16 md:mt-20 grid grid-cols-2 gap-6 bg-white border border-gray-200 px-6 py-10 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl md:text-4xl poppins-bold-italic text-[#CB006B]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[11px] poppins-semibold uppercase tracking-widest text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* ---------- Showcase Catalog CTA ---------- */}
        <div className="mt-16 md:mt-24 text-center bg-white border border-gray-200 py-14 px-6">
          <span className="text-[10px] poppins-bold uppercase tracking-[0.3em] text-[#CB006B]">
            Digital Lookbook
          </span>
          <h3 className="mt-2 text-2xl sm:text-3xl poppins-bold-italic uppercase tracking-tight text-black">
            Discover The Full Collection
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-xs sm:text-sm text-gray-600 leading-relaxed">
            Browse our complete showcase of shades, textures, and beauty tools
            designed to bring out your signature glow.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-black hover:bg-[#CB006B] text-white px-8 py-3.5 text-xs poppins-bold uppercase tracking-[0.2em] transition-colors duration-300"
          >
            <span>Explore Collection</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}