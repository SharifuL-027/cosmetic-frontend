import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, Check } from 'lucide-react';
import { productsData } from '../../data/products';

export default function NewAdditionSpotlight() {
  // productsData থেকে Kissproof Lip Liner খুঁজে নেওয়া
  const foundProduct = productsData.find(
    (p) => p._id === 'wbb-kissproof-lip-liner'
  );

  const productId = foundProduct?._id || 'wbb-kissproof-lip-liner';
  const productName = foundProduct?.name || 'Kissproof Lip Liner';
  const productImage =
    'https://res.cloudinary.com/kpuio2i4/image/upload/q_auto,f_auto/v1797247797/Using_model_with_product_3e086dd7_fmr3sm.jpg';

  const lipShades = [
    { name: 'Burnt Umber', color: '#7A3E2E' },
    { name: 'Latte', color: '#B5836D' },
    { name: 'Chocolate', color: '#593326' },
    { name: 'Sangria Red', color: '#9E1E32' },
    { name: 'Dark Brown', color: '#3B2019' },
    { name: 'Red Wine', color: '#6E1423' }
  ];

  const features = [
    '100% Kissproof & Transfer-Resistant Lock',
    'Weightless Velvet-Matte Precision Glide',
    'Zero Feathering or Bleeding All Day',
    'Infused with Botanical Oils & Vitamin E'
  ];

  return (
    <section className="w-full py-16 sm:py-24 bg-[#FAF6F1] ">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* বাম পাশ: ইমেজের ঠিক মাঝ বরাবর অ্যালাইন করা কন্টেন্ট (৬ কলাম) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            

            {/* টাইটেল ও সাবটাইটেল */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] poppins-bold-italic uppercase tracking-tight text-black leading-[1.1]">
                WBB New Addition <br />
                <span className="text-[#CB006B] italic">Kissproof</span> Lip Liner
              </h2>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gray-500 mt-3">
                The New Signature — {productName}
              </p>
            </div>

            {/* পরিমার্জিত লাক্সারি বর্ণনা */}
            <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
              Crafted for effortless definition and lasting allure, the{' '}
              <strong className="text-black font-semibold">
                White Birch Beauty Kissproof Lip Liner
              </strong>{' '}
              wraps your lips in rich, single-stroke velvet pigment. Its ultra-creamy
              formula sculpts fuller-looking contours with zero tugging—setting to a
              feather-light, smudge-proof finish that stays luminous from morning
              espresso to midnight.
            </p>

            {/* ৪টি মূল বৈশিষ্ট্য */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#CB006B]/10 text-[#CB006B] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span className="text-xs sm:text-[13px] font-semibold text-gray-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* ৬টি সিগনেচার শেড প্রিভিউ */}
            <div className="pt-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-400 mb-3">
                6 Curated Velvet Shades
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {lipShades.map((shade) => (
                  <div
                    key={shade.name}
                    className="flex items-center gap-2.5 bg-white/80 border border-[#E6DDD1] px-3 py-2 rounded-lg"
                  >
                    <span
                      style={{ backgroundColor: shade.color }}
                      className="w-4 h-4 rounded-full shrink-0 border border-white shadow-2xs ring-1 ring-black/15"
                    />
                    <span className="text-[11px] font-semibold text-gray-800 truncate">
                      {shade.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA বাটন */}
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <Link
                to={`/product/${productId}`}
                className="bg-black hover:bg-[#CB006B] text-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] inline-flex items-center gap-2 transition-colors"
              >
                Explore Lip Liner
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/shop?sub=Lips"
                className="border border-black hover:border-[#CB006B] text-black hover:text-[#CB006B] bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors"
              >
                View Lip Collection
              </Link>
            </div>
          </motion.div>

          {/* ডান পাশ: বড় 1:1 Aspect Ratio Image with rounded-[18px] (৬ কলাম) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <Link
              to={`/product/${productId}`}
              className="group relative block w-full aspect-square rounded-[18px] overflow-hidden bg-white border border-[#E6DDD1] shadow-md"
            >
              <img
                src={productImage}
                alt={productName}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* টপ কর্নার ব্যাজ */}
              <span className="absolute top-4 left-4 bg-black/85 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                New Addition
              </span>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}