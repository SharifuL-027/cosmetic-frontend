import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { productsData } from '../../data/products';

const defaultCampaigns = [
  {
    id: 1,
    title: 'White Birch Beauty Eyeliner',
    subtitle: 'Flawless base for all day wear',
    modelImage: 'https://res.cloudinary.com/wtbwxhmc/image/upload/v1793166069/image.png_17b1d13c_2K_v8zjwl.jpg',
    imagePosition: 'left',
    routineLink: '/shop?sub=Eyes',
    keywords: ['eye', 'eyes', 'eyeliner', 'eye liner', 'liner', 'mascara', 'eyeshadow', 'brow', 'kajal'],
    // ১টির বেশি Eye প্রোডাক্ট না থাকলে এই কমপ্লিমেন্টারি প্রোডাক্টটি ২য় স্লটে দেখাবে
    companionProductId: 'wbb-compact-powder'
  },
  {
    id: 2,
    title: 'THE PERFECT POUT',
    subtitle: 'Bold lips that make a statement',
    modelImage: 'https://res.cloudinary.com/wtbwxhmc/image/upload/v1796730602/Creating_product_image_with_model_522607a8_ihqz36.jpg',
    imagePosition: 'right',
    routineLink: '/shop?sub=Lips',
    keywords: ['lip', 'lips', 'lipstick', 'lip gloss', 'lipgloss', 'lip liner', 'lip balm', 'tint'],
    companionProductId: 'wbb-waterproof-lipgloss'
  }
];

export default function ShopTheLook() {
  const campaigns = useMemo(() => {
    return defaultCampaigns.map((camp) => {
      // হার্ডকোডেড productsData থেকে ওই লুকের প্রোডাক্টগুলো ফিল্টার করা
      const matchedProducts = productsData.filter((p) => {
        const catText =
          typeof p.category === 'object' && p.category !== null
            ? Object.values(p.category).filter(Boolean).join(' ')
            : String(p.category || '');

        const searchableText = `${catText} ${p.name || ''}`.toLowerCase();
        return camp.keywords.some((kw) => searchableText.includes(kw));
      });

      let finalProducts = matchedProducts.slice(0, 2);

      // যদি ওই ক্যাটাগরিতে মাত্র ১টি প্রোডাক্ট থাকে, তবে ২য় স্লটে companion প্রোডাক্ট যোগ করবে
      if (finalProducts.length === 1) {
        const companion =
          productsData.find(
            (p) => p._id === camp.companionProductId && p._id !== finalProducts[0]._id
          ) || productsData.find((p) => p._id !== finalProducts[0]._id);

        if (companion) {
          finalProducts = [finalProducts[0], companion];
        }
      }

      return {
        ...camp,
        products: finalProducts
      };
    });
  }, []);

  return (
    <section className="w-full bg-[#FAF6F1] py-20 border-t border-gray-100">
      <div className="max-w-400 mx-auto px-4 sm:px-6 lg:px-8 space-y-28 sm:space-y-32">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl poppins-bold-italic tracking-tighter text-black uppercase">
            GET THE <span className="text-[#CB006B]">LOOK</span>
          </h2>
          <p className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-widest mt-4">
            Explore our signature routines
          </p>
        </div>

        {/* Campaign Blocks */}
        {campaigns.map((campaign) => (
          <motion.div
            key={campaign.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className={`grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center ${
              campaign.imagePosition === 'right' ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Model Image Section (বড় ইমেজ অপরিবর্তিত রাখা হয়েছে) */}
            <div
              className={`md:col-span-6 flex flex-col items-center text-center ${
                campaign.imagePosition === 'right' ? 'md:order-last' : ''
              }`}
            >
              <div className="w-full max-w-[500px] aspect-square rounded-3xl overflow-hidden mb-6 relative group flex items-center justify-center cursor-pointer shadow-sm">
                <img
                  src={campaign.modelImage}
                  alt={campaign.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-colors duration-500 z-10 rounded-3xl"></div>

                <Link
                  to={campaign.routineLink}
                  className="z-20 border-2 border-white px-10 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 rounded-full"
                >
                  Explore Routine
                </Link>
              </div>

              <h3 className="text-xl poppins-semibold-italic uppercase tracking-widest text-black">
                {campaign.title}
              </h3>
              <p className="text-[10px] text-gray-500 mt-2 font-bold tracking-widest uppercase">
                {campaign.subtitle}
              </p>
            </div>

            {/* Products Section (হার্ডকোডেড productsData থেকে ২টি প্রোডাক্ট) */}
            <div className="md:col-span-6 grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8 px-2 sm:px-4">
              {campaign.products.map((product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  className="group flex flex-col items-center text-center cursor-pointer transition-all"
                >
                  {/* Clean Square Product Card */}
                  <div className="w-full aspect-square mb-4 rounded-2xl overflow-hidden bg-[#F9F9F9] border border-gray-100 group-hover:border-gray-300 transition-colors">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Sub-category Tag */}
                  <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-1">
                    {product.category?.subChild || product.category?.sub || 'Signature'}
                  </span>

                  {/* Clean Product Name */}
                  <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-black line-clamp-2 group-hover:text-[#CB006B] transition-colors leading-relaxed">
                    {product.name}
                  </h4>
                </Link>
              ))}
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}