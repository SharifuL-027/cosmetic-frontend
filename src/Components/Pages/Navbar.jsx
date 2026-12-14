import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  User,
  Menu,
  X,
  ChevronDown,
  UserCircle,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { productsData } from '../../data/products';

const announcementItems = [
  'Explore Our Signature Collection',
  '100% Cruelty-Free & Dermatologist Tested',
  '24-Hour Long-Lasting Luxury Formulas',
  'Discover Your Signature Glow With White Birch Beauty',
];

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const currentMainParam = searchParams.get('main');

  // রুট পরিবর্তন হলে সব ড্রপডাউন/মডাল বন্ধ করা
  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  // লোকাল স্টোরেজ থেকে ইউজারের ডাটা চেক করা
  useEffect(() => {
    const userInfo = localStorage.getItem('wbb_user');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  // স্ক্রল ট্র্যাক করা
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // productsData থেকে ডাইনামিক ক্যাটাগরি ট্রি তৈরি
  const categories = useMemo(() => {
    const catMap = new Map();

    productsData.forEach((product) => {
      const mainName = product.category?.main;
      const subName = product.category?.sub;
      const subChildName = product.category?.subChild;

      if (!mainName) return;

      if (!catMap.has(mainName)) {
        catMap.set(mainName, {
          name: mainName,
          subMap: new Map(),
          featuredProduct: product
        });
      }

      const mainEntry = catMap.get(mainName);

      if (subName) {
        if (!mainEntry.subMap.has(subName)) {
          mainEntry.subMap.set(subName, {
            name: subName,
            subChildren: new Set()
          });
        }
        if (subChildName) {
          mainEntry.subMap.get(subName).subChildren.add(subChildName);
        }
      }
    });

    return Array.from(catMap.values()).map((cat) => ({
      name: cat.name,
      featuredProduct: cat.featuredProduct,
      subCategories: Array.from(cat.subMap.values()).map((sub) => ({
        name: sub.name,
        subChildren: Array.from(sub.subChildren)
      }))
    }));
  }, []);

  // লাইভ সার্চ রেজাল্ট ফিল্টারিং
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return productsData.slice(0, 4);

    return productsData.filter((p) => {
      const nameMatch = p.name?.toLowerCase().includes(q);
      const subMatch = p.category?.sub?.toLowerCase().includes(q);
      const mainMatch = p.category?.main?.toLowerCase().includes(q);
      const subChildMatch = p.category?.subChild?.toLowerCase().includes(q);
      return nameMatch || subMatch || mainMatch || subChildMatch;
    });
  }, [searchQuery]);

  // অ্যাক্টিভ রুট চেক হেল্পার
  const isHomeActive = location.pathname === '/';
  const isCatalogActive =
    location.pathname === '/shop' && !location.search;
  const isAboutActive = location.pathname === '/about';

  return (
    <>
      {/* Sticky Wrapper: স্ক্রল করলে শুধু টপবার হাইড হবে, ন্যাভবারের হাইট একই থাকবে */}
      <div className="w-full sticky top-0 z-50">
        {/* Top Pink Announcement Bar — Continuous Left-to-Right Marquee */}
        <div
          className={`w-full bg-[#f50083] text-white text-[11px] sm:text-xs poppins-semibold tracking-[0.18em] overflow-hidden transition-all duration-300 ${
            isScrolled
              ? 'max-h-0 py-0 opacity-0'
              : 'max-h-12 py-2.5 opacity-100'
          }`}
        >
          <motion.div
            className="flex w-max items-center"
            initial={{ x: '-50%' }}
            animate={{ x: '0%' }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 28,
            }}
          >
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center shrink-0">
                {announcementItems.map((text, idx) => (
                  <Link
                    key={`${loopIndex}-${idx}`}
                    to="/shop"
                    className="uppercase hover:underline cursor-pointer inline-flex items-center gap-3 mx-6 sm:mx-10 whitespace-nowrap"
                  >
                    
                    <span>{text}</span>
                  </Link>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Main Header (Fixed height h-24, does not shrink on scroll) */}
        <header
          className={`w-full bg-white transition-shadow duration-300 ${
            isScrolled ? 'shadow-md' : 'border-b border-gray-100'
          }`}
        >
          <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-24">
              
              {/* Mobile Hamburger Button */}
              <div className="flex lg:hidden flex-1">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="p-2 -ml-2 text-black hover:text-[#CB006B] transition-colors cursor-pointer"
                  aria-label="Open Menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>

              {/* Brand Logo (Fixed size) */}
              <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
                <Link
                  to="/"
                  className="hover:scale-105 transition-transform duration-300 block"
                >
                  <img
                    src="https://res.cloudinary.com/wtbwxhmc/image/upload/v1794806098/Gemini_Generated_Image_sj045jsj045jsj04-removebg-preview_ybnkg5.png"
                    alt="WBB Logo"
                    className="h-12 lg:h-16 w-auto"
                  />
                </Link>
              </div>

              {/* Desktop Navigation Links */}
              <div className="hidden lg:flex flex-1 justify-end h-full items-center gap-9">
                <nav className="flex space-x-8 h-full items-center">
                  <Link
                    to="/"
                    className={`text-[13px] poppins-bold uppercase tracking-wider transition-colors ${
                      isHomeActive
                        ? 'text-[#CB006B]'
                        : 'text-black hover:text-[#CB006B]'
                    }`}
                  >
                    Home
                  </Link>

                  {categories.map((category) => {
                    const isCatActive =
                      location.pathname === '/shop' &&
                      currentMainParam?.toLowerCase() ===
                        category.name.toLowerCase();

                    return (
                      <div
                        key={category.name}
                        className="h-full flex items-center cursor-pointer group relative"
                        onMouseEnter={() => setActiveMenu(category.name)}
                        onMouseLeave={() => setActiveMenu(null)}
                      >
                        <Link
                          to={`/shop?main=${encodeURIComponent(category.name)}`}
                          className={`text-[13px] poppins-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                            isCatActive
                              ? 'text-[#CB006B]'
                              : 'text-black group-hover:text-[#CB006B]'
                          }`}
                        >
                          {category.name}
                          {category.subCategories.length > 0 && (
                            <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                          )}
                        </Link>

                        {/* Mega Menu Dropdown */}
                        <AnimatePresence>
                          {activeMenu === category.name &&
                            category.subCategories.length > 0 && (
                              <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 15 }}
                                transition={{ duration: 0.2, ease: 'easeOut' }}
                                className="fixed left-0 right-0 top-full bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] border-t-[3px] border-[#CB006B] py-10 z-50"
                              >
                                <div className="max-w-350 mx-auto px-8 grid grid-cols-12 gap-8">
                                  {/* Sub-categories Columns (8 cols) */}
                                  <div className="col-span-8 grid grid-cols-3 gap-8">
                                    {category.subCategories.map((sub) => (
                                      <div key={sub.name} className="flex flex-col">
                                        <Link
                                          to={`/shop?main=${encodeURIComponent(
                                            category.name
                                          )}&sub=${encodeURIComponent(sub.name)}`}
                                          className="text-[13px] poppins-bold tracking-wider mb-3.5 uppercase border-b border-gray-100 pb-2 text-black hover:text-[#CB006B] transition-colors flex items-center justify-between w-full text-left"
                                        >
                                          <span>{sub.name}</span>
                                          <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                                        </Link>

                                        <ul className="space-y-2.5">
                                          {sub.subChildren.map((child) => (
                                            <li key={child}>
                                              <Link
                                                to={`/shop?main=${encodeURIComponent(
                                                  category.name
                                                )}&sub=${encodeURIComponent(
                                                  sub.name
                                                )}&subChild=${encodeURIComponent(child)}`}
                                                className="text-[13px] poppins-normal text-gray-700 hover:text-[#CB006B] hover:pl-1.5 transition-all duration-200 block"
                                              >
                                                {child}
                                              </Link>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ))}
                                  </div>

                                  {/* Featured Product Spotlight Card (4 cols) */}
                                  {category.featuredProduct && (
                                    <div className="col-span-4 border-l border-gray-100 pl-8">
                                      <p className="text-[10px] poppins-bold uppercase tracking-[0.2em] text-[#CB006B] mb-3">
                                        Featured in {category.name}
                                      </p>
                                      <Link
                                        to={`/product/${category.featuredProduct._id}`}
                                        className="group/card flex items-center gap-4 bg-[#F9F9F9] p-3 border border-gray-100 hover:border-gray-300 transition-colors"
                                      >
                                        <img
                                          src={category.featuredProduct.image}
                                          alt={category.featuredProduct.name}
                                          className="w-20 h-20 object-cover bg-white shrink-0 group-hover/card:scale-105 transition-transform duration-300"
                                        />
                                        <div className="min-w-0">
                                          <span className="text-[9px] poppins-semibold uppercase tracking-widest text-gray-400 block">
                                            {category.featuredProduct.badge || 'Signature'}
                                          </span>
                                          <h4 className="text-xs poppins-bold text-black group-hover/card:text-[#CB006B] transition-colors line-clamp-2 mt-0.5">
                                            {category.featuredProduct.name}
                                          </h4>
                                          <span className="text-[10px] poppins-semibold uppercase tracking-wider text-black underline mt-2 inline-block">
                                            Explore Product
                                          </span>
                                        </div>
                                      </Link>
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  <Link
                    to="/shop"
                    className={`text-[13px] poppins-bold uppercase tracking-wider transition-colors ${
                      isCatalogActive
                        ? 'text-[#CB006B]'
                        : 'text-black hover:text-[#CB006B]'
                    }`}
                  >
                    Catalog
                  </Link>

                  <Link
                    to="/about"
                    className={`text-[13px] poppins-bold uppercase tracking-wider transition-colors ${
                      isAboutActive
                        ? 'text-[#CB006B]'
                        : 'text-black hover:text-[#CB006B]'
                    }`}
                  >
                    About
                  </Link>
                </nav>

                <div className="h-6 w-px bg-gray-200"></div>

                {/* Right Action Icons */}
                <div className="flex items-center space-x-5">
                  <button
                    type="button"
                    onClick={() => setSearchOpen(!searchOpen)}
                    className="text-black hover:text-[#CB006B] hover:scale-110 transition-all duration-200 cursor-pointer"
                    aria-label="Search Products"
                  >
                    <Search className="w-5 h-5 stroke-[1.6]" />
                  </button>

                  {user && (
                    <Link
                      to={user.role === 'admin' ? '/admin/dashboard' : '/profile'}
                      className="text-black hover:text-[#CB006B] hover:scale-110 transition-all duration-200"
                    >
                      <User className="w-5 h-5 stroke-[1.6]" />
                    </Link>
                  )}
                </div>
              </div>

              {/* Mobile Right Search Icon */}
              <div className="flex lg:hidden flex-1 justify-end items-center space-x-5">
                <button
                  type="button"
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="text-black hover:text-[#CB006B] transition-colors cursor-pointer"
                  aria-label="Search Products"
                >
                  <Search className="w-5 h-5 stroke-[1.6]" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Live Search Drawer */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="bg-white border-t border-gray-200 shadow-xl overflow-hidden"
              >
                <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
                  <div className="relative flex items-center border-b-2 border-[#f50083] pb-2">
                    <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search foundation, eyeliner, lipgloss, roller..."
                      className="w-full text-sm sm:text-base poppins-normal text-black placeholder-gray-400 focus:outline-none bg-transparent"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="text-xs poppins-bold text-gray-400 hover:text-black mr-3 uppercase cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      className="text-gray-500 hover:text-black cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Live Search Results */}
                  <div className="mt-5">
                    <p className="text-[10px] poppins-bold uppercase tracking-[0.2em] text-gray-400 mb-3">
                      {searchQuery.trim()
                        ? `Matching Products (${searchResults.length})`
                        : 'Popular in Showcase'}
                    </p>

                    {searchResults.length === 0 ? (
                      <p className="text-xs poppins-normal text-gray-500 py-4">
                        No products matched "{searchQuery}".
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                        {searchResults.slice(0, 4).map((item) => (
                          <Link
                            key={item._id}
                            to={`/product/${item._id}`}
                            onClick={() => setSearchOpen(false)}
                            className="group flex flex-col bg-[#F9F9F9] border border-gray-100 hover:border-[#CB006B] p-2 transition-colors"
                          >
                            <div className="aspect-square overflow-hidden bg-white mb-2">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <span className="text-[9px] poppins-bold uppercase tracking-wider text-[#CB006B]">
                              {item.category?.sub || item.category?.main}
                            </span>
                            <p className="text-xs poppins-semibold text-black line-clamp-1 mt-0.5">
                              {item.name}
                            </p>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 bg-white z-60 lg:hidden flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <span className="text-2xl poppins-bold-italic tracking-tight text-black">
                WBB
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-black hover:text-[#CB006B] cursor-pointer"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <div className="flex flex-col p-6 space-y-4 overflow-y-auto flex-1">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base poppins-bold border-b border-gray-100 pb-4 uppercase tracking-wider transition-colors ${
                  isHomeActive
                    ? 'text-[#CB006B]'
                    : 'text-black hover:text-[#CB006B]'
                }`}
              >
                Home
              </Link>

              {categories.map((category) => {
                const isExpanded = expandedMobileCat === category.name;
                const isCatActive =
                  location.pathname === '/shop' &&
                  currentMainParam?.toLowerCase() ===
                    category.name.toLowerCase();

                return (
                  <div key={category.name} className="border-b border-gray-100 pb-3">
                    <div className="flex justify-between items-center">
                      <Link
                        to={`/shop?main=${encodeURIComponent(category.name)}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`text-base poppins-bold uppercase tracking-wider transition-colors ${
                          isCatActive
                            ? 'text-[#CB006B]'
                            : 'text-black hover:text-[#CB006B]'
                        }`}
                      >
                        {category.name}
                      </Link>
                      {category.subCategories.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCat(isExpanded ? null : category.name)
                          }
                          className="p-2 text-gray-400 hover:text-black cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-[#CB006B]' : '-rotate-90'
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pl-3 pt-3 space-y-3"
                        >
                          {category.subCategories.map((sub) => (
                            <div key={sub.name}>
                              <Link
                                to={`/shop?main=${encodeURIComponent(
                                  category.name
                                )}&sub=${encodeURIComponent(sub.name)}`}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-xs poppins-bold uppercase tracking-wider text-[#CB006B] block mb-1"
                              >
                                {sub.name}
                              </Link>
                              <div className="pl-2.5 space-y-1 border-l border-gray-200">
                                {sub.subChildren.map((child) => (
                                  <Link
                                    key={child}
                                    to={`/shop?main=${encodeURIComponent(
                                      category.name
                                    )}&sub=${encodeURIComponent(
                                      sub.name
                                    )}&subChild=${encodeURIComponent(child)}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block text-xs poppins-normal text-gray-600 hover:text-black py-0.5"
                                  >
                                    {child}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base poppins-bold border-b border-gray-100 pb-4 uppercase tracking-wider flex justify-between items-center transition-colors ${
                  isCatalogActive
                    ? 'text-[#CB006B]'
                    : 'text-black hover:text-[#CB006B]'
                }`}
              >
                All Products <ChevronDown className="w-5 h-5 text-gray-400 -rotate-90" />
              </Link>

              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base poppins-bold border-b border-gray-100 pb-4 uppercase tracking-wider flex justify-between items-center transition-colors ${
                  isAboutActive
                    ? 'text-[#CB006B]'
                    : 'text-black hover:text-[#CB006B]'
                }`}
              >
                About <ChevronDown className="w-5 h-5 text-gray-400 -rotate-90" />
              </Link>
            </div>

            {user && (
              <div className="p-6 bg-gray-50 mt-auto border-t border-gray-100">
                <Link
                  to={user.role === 'admin' ? '/admin/dashboard' : '/profile'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-black poppins-bold uppercase tracking-widest text-xs"
                >
                  <UserCircle className="w-6 h-6 text-[#CB006B]" />
                  {user.role === 'admin' ? 'Admin Panel' : 'My Account'}
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}