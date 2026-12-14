import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Eye, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { productsData } from '../../data/products';

// Cloudinary ইমেজগুলোকে কার্ডের সাইজ অনুযায়ী হালকা ও ফাস্ট করার হেল্পার
const getOptimizedImage = (url) => {
  if (!url || typeof url !== 'string') return '';
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', '/upload/f_auto,q_auto,w_500/');
  }
  return url;
};

export default function Shop() {
  const [searchParams] = useSearchParams();
  const mainCategory = searchParams.get('main');
  const subCategory = searchParams.get('sub');
  const subChildCategory = searchParams.get('subChild');
  const badge = searchParams.get('badge');

  // কুইক ফিল্টার বারের জন্য ইউনিক মেইন ক্যাটাগরি লিস্ট
  const mainCategories = useMemo(() => {
    const unique = new Set(
      productsData.map((p) => p.category?.main).filter(Boolean)
    );
    return Array.from(unique);
  }, []);

  // URL প্যারামিটার অনুযায়ী কেস-ইনসেন্সিটিভভাবে প্রোডাক্ট ফিল্টার করা
  const filteredProducts = useMemo(() => {
    let result = productsData;

    if (mainCategory) {
      result = result.filter(
        (p) =>
          p.category?.main?.toLowerCase().trim() ===
          mainCategory.toLowerCase().trim()
      );
    }
    if (subCategory) {
      result = result.filter(
        (p) =>
          p.category?.sub?.toLowerCase().trim() ===
          subCategory.toLowerCase().trim()
      );
    }
    if (subChildCategory) {
      result = result.filter(
        (p) =>
          p.category?.subChild?.toLowerCase().trim() ===
          subChildCategory.toLowerCase().trim()
      );
    }
    if (badge) {
      result = result.filter(
        (p) =>
          p.badge?.toLowerCase().trim() === badge.toLowerCase().trim()
      );
    }

    return result;
  }, [mainCategory, subCategory, subChildCategory, badge]);

  // পেজের হেডিং ডাইনামিক করা
  const pageTitle =
    subChildCategory || subCategory || mainCategory || 'All Collection';

  return (
    <div className="w-full min-h-screen bg-[#F9F9F9] pt-6 sm:pt-10 pb-20">
      <div className="max-w-350 mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Page Header (Mobile & Desktop Responsive) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 sm:mb-10 border-b border-gray-200 pb-4 sm:pb-6 gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#CB006B] flex items-center gap-1.5 mb-1">
              <Sparkles className="w-3 h-3" /> White Birch Beauty Catalog
            </span>
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl sm:text-3xl md:text-4xl poppins-bold-italic tracking-tighter text-black uppercase"
            >
              {pageTitle}
            </motion.h1>
            <p className="text-gray-500 text-[10px] sm:text-xs mt-1 sm:mt-2 font-medium uppercase tracking-widest">
              Showcasing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </p>
          </div>

          {/* Interactive Quick Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <Link
              to="/shop"
              className={`px-3.5 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest border transition-colors shrink-0 ${
                !mainCategory && !subCategory && !subChildCategory && !badge
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-black border-gray-300 hover:border-[#CB006B] hover:text-[#CB006B]'
              }`}
            >
              All ({productsData.length})
            </Link>

            {mainCategories.map((cat) => {
              const isActive =
                mainCategory?.toLowerCase() === cat.toLowerCase() &&
                !subCategory &&
                !subChildCategory;
              return (
                <Link
                  key={cat}
                  to={`/shop?main=${encodeURIComponent(cat)}`}
                  className={`px-3.5 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest border transition-colors shrink-0 ${
                    isActive
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-gray-300 hover:border-[#CB006B] hover:text-[#CB006B]'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Empty State or Minimal Showcase Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 flex flex-col items-center px-4">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-400 uppercase tracking-widest">
              No products found
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-2">
              Try exploring another category from our collection
            </p>
            <Link
              to="/shop"
              className="mt-6 sm:mt-8 border-2 border-[#CB006B] text-[#CB006B] px-6 sm:px-8 py-2.5 sm:py-3 text-[11px] sm:text-xs font-bold uppercase tracking-widest hover:bg-[#CB006B] hover:text-white transition-colors"
            >
              View Full Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8 lg:gap-y-12">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.35 }}
                className="group flex flex-col bg-transparent"
              >
                {/* 1:1 Square Image Container */}
                <div className="relative w-full aspect-square overflow-hidden bg-transparent">
                  <Link
                    to={`/product/${product._id}`}
                    className="block w-full h-full"
                  >
                    <img
                      src={getOptimizedImage(product.image)}
                      alt={product.name}
                      decoding="async"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    />
                  </Link>

                  {/* Hover Details Button */}
                  <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
                    <Link
                      to={`/product/${product._id}`}
                      className="w-full bg-black/90 hover:bg-[#CB006B] text-white py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 backdrop-blur-xs transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      View Details
                    </Link>
                  </div>
                </div>

                {/* Minimal Product Info: শুধু ক্যাটাগরি এবং নাম */}
                <div className="flex flex-col text-center pt-3 px-1">
                  <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    {product.category?.subChild ||
                      product.category?.sub ||
                      product.category?.main ||
                      'Beauty'}
                  </span>
                  <Link
                    to={`/product/${product._id}`}
                    className="text-xs sm:text-[13px] font-bold text-black hover:text-[#CB006B] transition-colors uppercase tracking-wider line-clamp-2"
                  >
                    {product.name}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}