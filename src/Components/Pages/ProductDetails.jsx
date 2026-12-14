import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ZoomIn,
  Heart,
  Star,
  Sparkles,
  X,
  Award,
  MessageSquare,
  CheckCircle2,
  Eye
} from 'lucide-react';
import { productsData } from '../../data/products';

export default function ProductDetails() {
  const { id } = useParams();

  // হার্ডকোডেড ডেটা থেকে প্রোডাক্ট খোঁজা
  const product = productsData.find((item) => item._id === id) || null;

  // রিলেটেড প্রোডাক্ট (একই ক্যাটাগরিকে প্রাধান্য দিয়ে সর্বোচ্চ ৪টি)
  const relatedProducts = product
    ? (() => {
        const others = productsData.filter((item) => item._id !== product._id);
        const sameCat = others.filter(
          (item) => item.category?.main === product.category?.main
        );
        const combined = [...sameCat, ...others.filter((o) => !sameCat.includes(o))];
        return combined.slice(0, 4);
      })()
    : [];

  // গ্যালারি এবং প্রোডাক্ট সিলেকশন স্টেট
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedShade, setSelectedShade] = useState('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // ইনকোয়ারি মডাল স্টেট
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // অ্যাকর্ডিয়ন স্টেট
  const [openAccordion, setOpenAccordion] = useState('description');

  // রিভিউ ও প্রশ্নোত্তর স্টেট
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [reviewsList, setReviewsList] = useState([
    {
      id: 1,
      name: 'Nusrat Jahan',
      rating: 5,
      date: '2 days ago',
      comment: 'Packaging and texture both feel ultra-luxurious! Truly signature quality.'
    }
  ]);

  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [questionInput, setQuestionInput] = useState('');
  const [questionsList, setQuestionsList] = useState([
    {
      id: 1,
      q: 'Is this suitable for sensitive skin?',
      a: 'Yes, it is dermatologist-tested, cruelty-free, and gentle on all skin types.'
    }
  ]);

  // প্রোডাক্ট পরিবর্তন হলে স্টেট রিসেট ও ডিফল্ট শেড সেট করা
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImgIndex(0);
    setIsInquiryOpen(false);
    setInquirySent(false);

    if (product?.shades && product.shades.length > 0) {
      const firstShade = product.shades[0];
      setSelectedShade(
        typeof firstShade === 'object' && firstShade !== null
          ? firstShade.name
          : firstShade
      );
    } else {
      setSelectedShade('');
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h2 className="text-xl font-black uppercase tracking-widest text-black mb-2">
          Product Not Found
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          The product you are looking for is not available in our showcase.
        </p>
        <Link
          to="/shop"
          className="bg-black hover:bg-[#CB006B] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  // গ্যালারি ইমেজ অ্যারে
  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const handlePrevImage = () => {
    setActiveImgIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setActiveImgIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  // ইনকোয়ারি মডাল ওপেন করা
  const openProductInquiry = () => {
    const shadeText = selectedShade ? ` (Shade/Variant: ${selectedShade})` : '';
    setInquiryForm((prev) => ({
      ...prev,
      message: `Hello White Birch Beauty, I would like to know more details about "${product.name}"${shadeText}.`
    }));
    setInquirySent(false);
    setIsInquiryOpen(true);
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setIsInquiryOpen(false);
      setInquirySent(false);
      setInquiryForm({ name: '', email: '', phone: '', message: '' });
    }, 1800);
  };

  // নতুন রিভিউ সাবমিট
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!selectedRating || !reviewText.trim()) return;
    setReviewsList((prev) => [
      {
        id: Date.now(),
        name: reviewerName.trim() || 'Beauty Enthusiast',
        rating: selectedRating,
        date: 'Just now',
        comment: reviewText.trim()
      },
      ...prev
    ]);
    setSelectedRating(0);
    setReviewText('');
    setReviewerName('');
  };

  // নতুন প্রশ্ন সাবমিট
  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    if (!questionInput.trim()) return;
    setQuestionsList((prev) => [
      {
        id: Date.now(),
        q: questionInput.trim(),
        a: 'Thank you for asking! Our beauty specialist will reply shortly.'
      },
      ...prev
    ]);
    setQuestionInput('');
    setShowQuestionForm(false);
  };

  const accordions = [
    {
      id: 'why',
      title: 'Why We Love It',
      content:
        product.whyWeLoveIt ||
        'Curated by White Birch Beauty for its high-performance formula, velvety finish, and effortless luxury experience.'
    },
    {
      id: 'description',
      title: 'Description',
      content:
        product.description ||
        'Crafted with refined pigments and nourishing botanicals for smooth, long-lasting wear.'
    },
    {
      id: 'ingredients',
      title: 'Ingredients',
      content:
        product.ingredients ||
        'Aqua (Water), Glycerin, Botanical Extracts, Vitamin E, Natural Mineral Pigments. Paraben-free and 100% cruelty-free.'
    },
    {
      id: 'how-to-use',
      title: 'How To Use',
      content:
        product.howToUse ||
        'Apply gently onto clean, prepped skin or lips using fingertips or a precision brush.'
    }
  ];

  const highlightTags =
    product.highlights && product.highlights.length > 0
      ? product.highlights
      : ['100% AUTHENTIC', 'CRUELTY FREE', 'FOR ALL SKIN TYPES', 'DERMATOLOGIST TESTED'];

  return (
    <div className="bg-white text-[#111111] min-h-screen pb-24">
      
      {/* মিনিমাল ব্রেডক্রাম্ব */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3">
        <nav className="flex items-center flex-wrap gap-1.5 text-[11px] text-gray-500">
          <Link to="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-black transition-colors">
            {product.category?.main || 'Collection'}
          </Link>
          {product.category?.sub && (
            <>
              <span>/</span>
              <Link
                to={`/shop?sub=${encodeURIComponent(product.category.sub)}`}
                className="hover:text-black transition-colors"
              >
                {product.category.sub}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-black font-medium truncate max-w-[220px]">
            {product.name}
          </span>
        </nav>
      </div>

      {/* ১. মেইন প্রোডাক্ট শোকেস সেকশন */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* বাম কলাম: গ্যালারি, কোয়ালিটি ট্যাগ ও অ্যাকর্ডিয়ন (৭ কলাম) */}
          <div className="lg:col-span-7">
            {/* Creamy Image Container with object-contain (কোনো ছবি কাটবে না) */}
            <div className="relative w-full aspect-square sm:aspect-[4/3] bg-[#FAF6F1] border border-[#EDE6DC] overflow-hidden group flex items-center justify-center p-4 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={galleryImages[activeImgIndex]}
                  src={galleryImages[activeImgIndex]}
                  alt={product.name}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-contain"
                />
              </AnimatePresence>

              {product.badge && (
                <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  {product.badge}
                </span>
              )}

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-black hover:text-white text-black border border-[#E6DDD1] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-black hover:text-white text-black border border-[#E6DDD1] flex items-center justify-center transition-colors shadow-sm cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setIsLightboxOpen(true)}
                className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white hover:bg-black hover:text-white text-black border border-[#E6DDD1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                title="Zoom Image"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* থাম্বনেইল গ্যালারি (Creamy background + object-contain) */}
            {galleryImages.length > 1 && (
              <div className="flex items-center gap-2.5 mt-3 overflow-x-auto pb-1">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImgIndex(idx)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 shrink-0 border-2 overflow-hidden bg-[#FAF6F1] p-1 transition-all cursor-pointer ${
                      activeImgIndex === idx
                        ? 'border-black opacity-100'
                        : 'border-[#EDE6DC] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* কোয়ালিটি হাইলাইট ট্যাগস */}
            <div className="mt-5 pt-4 border-t border-gray-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2.5 flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#CB006B]" /> WBB Quality Assurance
              </p>
              <div className="flex flex-wrap gap-2">
                {highlightTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-700 bg-[#FAF6F1] border border-[#EDE6DC]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* প্রোডাক্ট ডিটেইলস ৪টি অ্যাকর্ডিয়ন */}
            <div className="mt-8 border-t border-gray-200 divide-y divide-gray-200">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-4 flex items-center justify-between text-left hover:text-[#CB006B] transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-bold text-black tracking-wide">
                        {acc.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                            {acc.content}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ডান কলাম: ক্রিমি ইনফো বক্স (৫ কলাম) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#FAF6F1] border border-[#EDE6DC] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#CB006B] mb-1.5">
                {product.category?.sub || product.category?.main || 'White Birch Beauty'}
              </p>
              <h1 className="text-2xl sm:text-[28px] font-bold text-black leading-snug">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex items-center text-black">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-black text-black" />
                  ))}
                </div>
                <span className="text-xs text-gray-500">
                  ({reviewsList.length} Community Reviews)
                </span>
              </div>

              {/* সংক্ষিপ্ত ব্র্যান্ড হাইলাইট সামারি */}
              <p className="text-sm text-gray-600 leading-relaxed mt-4">
                {product.whyWeLoveIt}
              </p>
            </div>

            {/* ব্র্যান্ড এক্সক্লুসিভ নোট বক্স */}
            <div className="bg-white/80 border border-[#E6DDD1] p-4 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-[#CB006B] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-black uppercase tracking-wider">
                  White Birch Beauty Signature Edition
                </p>
                <p className="text-[11px] text-gray-600 mt-1 leading-relaxed">
                  Formulated to professional artistry standards. Explore available shades below or connect with our team for wholesale & product inquiries.
                </p>
              </div>
            </div>

            {/* শেড / ভ্যারিয়েন্ট এক্সপ্লোরার */}
            {product.shades && product.shades.length > 0 && (
              <div className="pt-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-700 mb-3">
                  Selected Shade / Variant:{' '}
                  <span className="text-black font-black">{selectedShade}</span>
                </p>
                <div className="flex flex-wrap gap-3">
                  {product.shades.map((shadeItem, idx) => {
                    const isObj = typeof shadeItem === 'object' && shadeItem !== null;
                    const name = isObj ? shadeItem.name : String(shadeItem);
                    const colorCode = isObj
                      ? shadeItem.color
                      : typeof shadeItem === 'string' && shadeItem.startsWith('#')
                      ? shadeItem
                      : null;
                    const isActive = selectedShade === name;

                    return colorCode ? (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedShade(name)}
                        style={{ backgroundColor: colorCode }}
                        className={`w-9 h-9 rounded-full border transition-transform cursor-pointer ${
                          isActive
                            ? 'ring-2 ring-offset-2 ring-offset-[#FAF6F1] ring-black scale-110 border-white'
                            : 'border-gray-300 hover:scale-105'
                        }`}
                        title={name}
                        aria-label={name}
                      />
                    ) : (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedShade(name)}
                        className={`px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          isActive
                            ? 'border-black bg-black text-white'
                            : 'border-[#DCD3C6] bg-white text-gray-700 hover:border-black'
                        }`}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* প্রোডাক্ট ইনকোয়ারি ও উইশলিস্ট বাটন */}
            <div className="flex items-stretch gap-2.5 pt-2">
              <button
                type="button"
                onClick={openProductInquiry}
                className="flex-1 bg-[#111111] hover:bg-[#CB006B] text-white h-12 px-6 text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                INQUIRE ABOUT THIS PRODUCT
              </button>

              <button
                type="button"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-12 h-12 border bg-white flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-[#CB006B] text-[#CB006B]'
                    : 'border-[#DCD3C6] text-black hover:border-black'
                }`}
                aria-label="Save to Favorites"
                title="Save to Favorites"
              >
                <Heart
                  className={`w-4 h-4 ${isWishlisted ? 'fill-[#CB006B]' : ''}`}
                />
              </button>
            </div>

            <div className="pt-3 border-t border-[#E6DDD1] flex items-center justify-between text-[11px] text-gray-500">
              <span>Category: {product.category?.subChild || product.category?.sub}</span>
              <Link
                to="/shop"
                className="font-bold uppercase tracking-wider text-black hover:text-[#CB006B] underline"
              >
                View Full Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ২. REVIEWS & QUESTIONS সেকশন */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-gray-200 space-y-10">
        <div>
          <h2 className="text-lg font-bold text-black">Community Reviews</h2>
          <p className="text-xs text-gray-600 mt-3 mb-2">Rate this Product</p>

          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= (hoverRating || selectedRating);
              return (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setSelectedRating(star)}
                  className={`w-10 h-10 border flex items-center justify-center transition-colors cursor-pointer ${
                    filled
                      ? 'border-black bg-black text-white'
                      : 'border-gray-300 bg-white text-gray-400 hover:border-black'
                  }`}
                >
                  <Star className={`w-4 h-4 ${filled ? 'fill-white' : ''}`} />
                </button>
              );
            })}
          </div>

          {selectedRating > 0 && (
            <form
              onSubmit={handleReviewSubmit}
              className="mt-4 max-w-lg p-4 border border-[#EDE6DC] bg-[#FAF6F1] space-y-3"
            >
              <input
                type="text"
                placeholder="Your Name"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                className="w-full border border-gray-300 bg-white px-3 py-2 text-xs focus:outline-none focus:border-black"
              />
              <textarea
                rows="3"
                required
                placeholder="Share your experience with this product..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="w-full border border-gray-300 bg-white p-3 text-xs focus:outline-none focus:border-black"
              />
              <button
                type="submit"
                className="bg-black hover:bg-[#CB006B] text-white px-5 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          )}

          <div className="mt-6 space-y-4">
            {reviewsList.map((rev) => (
              <div key={rev.id} className="border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex text-black">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-black text-black" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-black">{rev.name}</span>
                  <span className="text-[11px] text-gray-400">• {rev.date}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1.5">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <h2 className="text-lg font-bold text-black mb-3">Product Q&A</h2>
          <button
            type="button"
            onClick={() => setShowQuestionForm(!showQuestionForm)}
            className="bg-[#111111] hover:bg-[#CB006B] text-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            ASK A QUESTION
          </button>

          {showQuestionForm && (
            <form
              onSubmit={handleQuestionSubmit}
              className="mt-4 max-w-lg flex gap-2"
            >
              <input
                type="text"
                required
                placeholder="Type your question about this product..."
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                className="flex-1 border border-gray-300 px-3 py-2 text-xs focus:outline-none focus:border-black"
              />
              <button
                type="submit"
                className="bg-black text-white px-4 py-2 text-[11px] font-bold uppercase tracking-wider cursor-pointer"
              >
                Post
              </button>
            </form>
          )}

          <div className="mt-5 space-y-3">
            {questionsList.map((item) => (
              <div key={item.id} className="text-xs space-y-1">
                <p className="font-bold text-black">Q: {item.q}</p>
                <p className="text-gray-600">A: {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ৩. YOU MAY ALSO LOVE (রিলেটেড শোকেস গ্রিড — ক্রিমি ইমেজ বক্স + object-contain) */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-12 border-t border-gray-200">
          <h2 className="text-center text-sm sm:text-base font-bold uppercase tracking-[0.25em] text-black mb-10">
            YOU MAY ALSO LOVE
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((item) => {
              const shadeCount = item.shades?.length || 0;
              return (
                <div
                  key={item._id}
                  className="group flex flex-col justify-between border border-gray-100 hover:border-gray-300 p-2.5 transition-colors bg-white"
                >
                  <div>
                    <div className="relative aspect-square bg-[#FAF6F1] overflow-hidden mb-3 p-2 flex items-center justify-center">
                      <Link to={`/product/${item._id}`} className="w-full h-full flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      <span className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-white/90 border border-[#EDE6DC] flex items-center justify-center text-[8px] font-black uppercase text-black">
                        WBB
                      </span>
                    </div>

                    <Link
                      to={`/product/${item._id}`}
                      className="text-xs font-bold text-black hover:text-[#CB006B] line-clamp-2 leading-snug min-h-[34px] block"
                    >
                      {item.name}
                    </Link>

                    <div className="mt-2">
                      <span className="inline-block border border-gray-300 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gray-600">
                        {item.badge || item.category?.sub || 'SIGNATURE'}
                      </span>
                    </div>

                    <p className="text-[11px] font-medium text-gray-500 mt-2 mb-3">
                      {shadeCount > 1
                        ? `${shadeCount} Shades Available`
                        : item.shades?.[0]?.name || 'Luxury Edition'}
                    </p>
                  </div>

                  <Link
                    to={`/product/${item._id}`}
                    className="w-full bg-[#111111] hover:bg-[#CB006B] text-white py-2.5 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" /> VIEW DETAILS
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* প্রোডাক্ট ইনকোয়ারি মডাল */}
      <AnimatePresence>
        {isInquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsInquiryOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-md p-6 sm:p-8 border border-gray-200 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsInquiryOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {inquirySent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#CB006B] mx-auto" />
                  <h3 className="text-lg font-black uppercase tracking-widest text-black">
                    Inquiry Received
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Thank you! Our White Birch Beauty team will get back to you shortly regarding <strong>{product.name}</strong>.
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#CB006B]">
                    White Birch Beauty Concierge
                  </p>
                  <h3 className="text-xl font-bold text-black mt-1">
                    Product Inquiry
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 mb-5">
                    {product.name} {selectedShade ? `• ${selectedShade}` : ''}
                  </p>

                  <form onSubmit={handleInquirySubmit} className="space-y-3.5">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={inquiryForm.name}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, name: e.target.value })
                      }
                      className="w-full border border-gray-300 px-3.5 py-2.5 text-xs focus:outline-none focus:border-black"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="email"
                        required
                        placeholder="Email Address *"
                        value={inquiryForm.email}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, email: e.target.value })
                        }
                        className="w-full border border-gray-300 px-3.5 py-2.5 text-xs focus:outline-none focus:border-black"
                      />
                      <input
                        type="tel"
                        placeholder="Phone / WhatsApp"
                        value={inquiryForm.phone}
                        onChange={(e) =>
                          setInquiryForm({ ...inquiryForm, phone: e.target.value })
                        }
                        className="w-full border border-gray-300 px-3.5 py-2.5 text-xs focus:outline-none focus:border-black"
                      />
                    </div>
                    <textarea
                      rows="3"
                      required
                      value={inquiryForm.message}
                      onChange={(e) =>
                        setInquiryForm({ ...inquiryForm, message: e.target.value })
                      }
                      className="w-full border border-gray-300 p-3 text-xs focus:outline-none focus:border-black"
                    />
                    <button
                      type="submit"
                      className="w-full bg-black hover:bg-[#CB006B] text-white py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      Send Inquiry
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ফুলস্ক্রিন জুম লাইটবক্স */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-5 right-5 text-white hover:text-[#CB006B] p-2 cursor-pointer"
            >
              <X className="w-7 h-7" />
            </button>
            <img
              src={galleryImages[activeImgIndex]}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[92vw] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}