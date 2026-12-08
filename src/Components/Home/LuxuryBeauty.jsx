import { useState, useEffect, useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Loader2, ShoppingBag, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';

// Cloudinary ইমেজগুলোকে কার্ডের সাইজ অনুযায়ী হালকা ও ফাস্ট করার হেল্পার
const getOptimizedImage = (url) => {
  if (!url || typeof url !== 'string') return '';
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', '/upload/f_auto,q_auto,w_500/');
  }
  return url;
};

export default function LuxuryBeauty() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
        const response = await fetch(`${apiUrl}/products`);

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        const productsList = Array.isArray(data) ? data : data.products || [];

        // প্রতি ক্যাটাগরি থেকে প্রোডাক্ট আগে রেখে বাকিগুলো যোগ করা হচ্ছে
        const categoryMap = new Map();
        productsList.forEach((product) => {
          const categoryName = product.category?.main || product.category || 'Exclusive';
          if (!categoryMap.has(categoryName)) {
            categoryMap.set(categoryName, product);
          }
        });

        let curatedProducts = Array.from(categoryMap.values());
        const remainingProducts = productsList.filter(
          (p) => !curatedProducts.some((cp) => cp._id === p._id)
        );
        curatedProducts = [...curatedProducts, ...remainingProducts];

        setProducts(curatedProducts.slice(0, 8));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToBag = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAddedId(product._id);
    setTimeout(() => setAddedId(null), 1500);
  };

  // অপ্রয়োজনীয় DOM না বাড়িয়ে সিমলেস লুপের জন্য লিস্ট তৈরি
  const marqueeProducts = useMemo(() => {
    if (products.length === 0) return [];
    let baseList = [...products];
    while (baseList.length < 4) {
      baseList = [...baseList, ...products];
    }
    return [...baseList, ...baseList];
  }, [products]);

  return (
    <section className="w-full bg-white py-24 overflow-hidden">
      {/* GPU Hardware-Accelerated Smooth Marquee CSS */}
      <style>{`
        @keyframes wbbMarqueeLeftToRight {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        .wbb-ltr-track {
          display: flex;
          width: max-content;
          will-change: transform;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          animation: wbbMarqueeLeftToRight 30s linear infinite;
        }
        .wbb-ltr-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-325 mx-auto px-4 sm:px-6 lg:px-8">
        {/* Elegant Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gray-500 text-[10px] font-bold tracking-[0.3em] uppercase mb-4"
          >
            Curated Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl poppins-bold-italic text-black tracking-tight uppercase mb-6"
          >
            Luxury <span className="text-[#CB006B]">Beauty</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-12 h-px bg-black/20"
          ></motion.div>
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-10 h-10 animate-spin text-[#CB006B]" />
        </div>
      ) : (
        /* Infinite Left-to-Right Auto-Scrolling Carousel */
        <div className="relative w-full overflow-hidden py-2">
          {/* দুই পাশে হালকা ফেড ইফেক্ট */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-linear-to-r from-white to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-linear-to-l from-white to-transparent z-20" />

          {/* gap এর বদলে কার্ডে pr-6 sm:pr-8 ব্যবহার করা হয়েছে যাতে -50% লুপ একদম নিখুঁত থাকে */}
          <div className="wbb-ltr-track">
            {marqueeProducts.map((product, index) => {
              const isAdded = addedId === product._id;
              return (
                <div
                  key={`${product._id}-${index}`}
                  className="pr-6 sm:pr-8 shrink-0"
                >
                  <div className="group flex flex-col cursor-pointer w-60 sm:w-70 lg:w-75">
                    {/* Square Image Container */}
                    <div className="relative w-full aspect-square bg-[#F9F9F9] overflow-hidden mb-5 border border-gray-100">
                      <Link to={`/product/${product._id}`} className="absolute inset-0 z-10"></Link>

                      <img
                        src={getOptimizedImage(product.image)}
                        alt={product.name}
                        decoding="async"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                      />

                      {/* Subtle Dark Overlay on Hover */}
                      <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                      {/* Rounded Floating Add to Bag Button */}
                      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[82%] z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                        <button
                          type="button"
                          onClick={(e) => handleAddToBag(e, product)}
                          className="w-full rounded-full bg-black text-white border border-black hover:bg-[#CB006B] hover:border-[#CB006B] py-3 px-5 text-[10px] font-bold tracking-[0.2em] uppercase transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added to Bag
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Minimalist Typography */}
                    <div className="flex flex-col px-1 text-center items-center">
                      <span className="text-[9px] font-bold tracking-[0.2em] text-gray-400 uppercase mb-1.5">
                        {product.category?.main || product.category || 'Exclusive'}
                      </span>

                      <Link
                        to={`/product/${product._id}`}
                        className="text-[12px] md:text-[13px] font-bold text-black hover:text-[#CB006B] transition-colors uppercase tracking-widest mb-1.5 line-clamp-1"
                      >
                        {product.name}
                      </Link>

                      {/* Price in Euro */}
                      <span className="text-[13px] font-semibold text-gray-700">
                        €{Number(product.price).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Minimalist View All Link */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mt-16 px-4"
        >
          <Link
            to="/shop"
            className="group relative text-[11px] font-bold uppercase tracking-[0.2em] text-black pb-2"
          >
            Discover The Full Collection
            <span className="absolute bottom-0 left-0 w-full h-px bg-black origin-left transform scale-x-100 group-hover:scale-x-0 transition-transform duration-300"></span>
            <span className="absolute bottom-0 right-0 w-full h-px bg-[#CB006B] origin-right transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>
        </motion.div>
      )}
    </section>
  );
}