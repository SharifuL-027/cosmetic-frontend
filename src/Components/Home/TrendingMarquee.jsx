import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { productsData } from '../../data/products';

// Cloudinary ইমেজগুলোকে কার্ডের সাইজ অনুযায়ী হালকা ও ফাস্ট করার হেল্পার
const getOptimizedImage = (url) => {
  if (!url || typeof url !== 'string') return '';
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', '/upload/f_auto,q_auto,w_500/');
  }
  return url;
};

export default function TrendingMarquee() {
  // সিমলেস লুপের জন্য হার্ডকোডেড প্রোডাক্টগুলো রিপিট করা হলো
  const marqueeProducts = useMemo(() => {
    if (!productsData || productsData.length === 0) return [];
    return [...productsData, ...productsData];
  }, []);

  return (
    <section className="relative w-full py-32 bg-[#e9a6cb] overflow-hidden flex flex-col items-center justify-center border-y border-pink-200">
      
      {/* 3D Section Header */}
      <div className="absolute top-14 z-30 text-center px-4">
        <h2 className="text-[#CB006B] text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase mb-3">
          Trending Now
        </h2>
        <h3 className="text-3xl md:text-5xl font-light text-black tracking-widest font-serif">
          THE <span className="italic text-[#CB006B]">GLAMOUR</span> ROLL
        </h3>
      </div>

      {/* 3D Marquee Container */}
      <div
        className="relative w-full flex items-center mt-20"
        style={{ perspective: '1200px' }}
      >
        {/* দুই পাশের ফেড এফেক্ট ব্যাকগ্রাউন্ডের (#e9a6cb) সাথে মিশিয়ে দেওয়া হয়েছে */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-48 bg-linear-to-r from-[#e9a6cb] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-16 md:w-48 bg-linear-to-l from-[#e9a6cb] to-transparent z-20 pointer-events-none"></div>

        {/* The Moving 3D Track */}
        <motion.div
          className="flex gap-8 md:gap-12 w-max"
          animate={{ x: ['-50%', '0%'] }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: 32
          }}
          style={{
            rotateX: '10deg',
            rotateY: '-15deg',
            rotateZ: '2deg',
            transformStyle: 'preserve-3d',
            willChange: 'transform'
          }}
        >
          {marqueeProducts.map((product, idx) => (
            <motion.div
              key={`${product._id}-${idx}`}
              whileHover={{
                scale: 1.05,
                translateZ: 80,
                rotateY: 15
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              style={{
                boxShadow:
                  '-15px 15px 30px rgba(0,0,0,0.15), inset 0 0 0 1px rgba(255,255,255,0.5)'
              }}
              className="relative w-48 md:w-72 aspect-[3/4] shrink-0 rounded-2xl overflow-hidden cursor-pointer group bg-white"
            >
              <Link to={`/product/${product._id}`} className="block w-full h-full">
                {/* Product Image */}
                <img
                  src={getOptimizedImage(product.image)}
                  alt={product.name}
                  decoding="async"
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />

                {/* Glass/Glossy Reflection Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Hover Product Title Overlay */}
                <div className="absolute bottom-4 left-4 right-4 z-10 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/60 shadow-sm">
                  <p className="text-[9px] font-bold uppercase tracking-widest text-[#CB006B]">
                    {product.category?.sub || product.category?.main || 'WBB'}
                  </p>
                  <p className="text-xs font-bold text-black truncate mt-0.5">
                    {product.name}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}