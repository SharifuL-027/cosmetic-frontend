import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';

// সোশ্যাল মিডিয়ার জন্য কাস্টম SVG আইকন
const FacebookIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 7.1A2.5 2.5 0 0 1 5 4.6h14a2.5 2.5 0 0 1 2.5 2.5v9.8a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5V7.1z" />
    <path d="m10 15 5-3-5-3v6z" />
  </svg>
);

const collectionLinks = [
  { label: 'All Collection', to: '/shop' },
  { label: 'Face Makeup', to: '/shop?sub=Face' },
  { label: 'Eye Cosmetics', to: '/shop?sub=Eyes' },
  { label: 'Lip Products', to: '/shop?sub=Lips' },
  { label: 'Skincare', to: '/shop?main=Skincare' },
  { label: 'Tools & Accessories', to: `/shop?main=${encodeURIComponent('Tools & Accessories')}` },
];

const brandLinks = [
  { label: 'Our Story', to: '/about' },
  { label: 'Full Catalog', to: '/shop' },
  { label: 'Foundation Range', to: '/shop?subChild=Foundation' },
  { label: 'Cruelty-Free Promise', to: '/about' },
  { label: 'Terms & Conditions', to: '/about' },
  { label: 'Privacy Policy', to: '/about' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gradient-to-b from-[#FFF0F6] via-[#FCE4EC] to-[#FAD8E6] text-[#111111] pt-14 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8 border-t-[5px] border-[#f50083]">
      <div className="max-w-350 mx-auto">
        
        {/* Middle Section: Mobile 2-Column & Desktop 4-Column Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-8 mb-12 sm:mb-16">
          
          {/* Column 1: Brand */}
          <div className="col-span-2 lg:col-span-1 flex flex-col">
            <Link
              to="/"
              className="mb-3 inline-block hover:scale-105 transition-transform duration-300 origin-left"
            >
              <img
                src="https://res.cloudinary.com/wtbwxhmc/image/upload/v1794806098/Gemini_Generated_Image_sj045jsj045jsj04-removebg-preview_ybnkg5.png"
                alt="White Birch Beauty Logo"
                className="h-14 sm:h-16 md:h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-gray-700 text-xs sm:text-sm poppins-normal leading-relaxed mb-6 sm:mb-8 pr-2 sm:pr-4">
              Empowering your everyday beauty. Discover high-performance, cruelty-free cosmetics designed to make you glow your own way.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3.5 sm:gap-4">
              {[
                { label: 'Instagram', icon: <InstagramIcon /> },
                { label: 'Facebook', icon: <FacebookIcon /> },
                { label: 'Twitter', icon: <TwitterIcon /> },
                { label: 'YouTube', icon: <YoutubeIcon /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 border border-[#F5C2D7] text-[#111111] flex items-center justify-center shadow-2xs hover:bg-[#CB006B] hover:border-[#CB006B] hover:text-white hover:-translate-y-1 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Collections */}
          <div className="col-span-1 flex flex-col">
            <h4 className="text-sm sm:text-base poppins-bold-italic tracking-wider uppercase mb-4 sm:mb-6 text-black">
              Collections
            </h4>
            <ul className="space-y-3 sm:space-y-3.5">
              {collectionLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-gray-700 text-xs sm:text-sm poppins-normal hover:text-[#CB006B] hover:pl-1.5 transition-all duration-300 block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: The Brand */}
          <div className="col-span-1 flex flex-col">
            <h4 className="text-sm sm:text-base poppins-bold-italic tracking-wider uppercase mb-4 sm:mb-6 text-black">
              The Brand
            </h4>
            <ul className="space-y-3 sm:space-y-3.5">
              {brandLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-gray-700 text-xs sm:text-sm poppins-normal hover:text-[#CB006B] hover:pl-1.5 transition-all duration-300 block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get In Touch */}
          <div className="col-span-2 lg:col-span-1 flex flex-col pt-5 border-t border-[#F4C2D7] lg:pt-0 lg:border-t-0">
            <h4 className="text-sm sm:text-base poppins-bold-italic tracking-wider uppercase mb-4 sm:mb-6 text-black">
              Contact Us
            </h4>
            <ul className="space-y-4 sm:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#CB006B] shrink-0 mt-0.5" />
                <span className="text-gray-700 text-xs sm:text-sm poppins-normal leading-relaxed">
                  14 Neptune Court,<br className="hidden lg:inline" />Vanguard Way, Cardiff, CF24 5PJ, United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#CB006B] shrink-0" />
                <span className="text-gray-700 text-xs sm:text-sm poppins-normal">
                  +44 20 7123 4567
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#CB006B] shrink-0" />
                <a
                  href="mailto:support@whitebirchbeauty.com"
                  className="text-gray-700 text-xs sm:text-sm poppins-normal hover:text-[#CB006B] transition-colors"
                >
                  support@whitebirchbeauty.com
                </a>
              </li>
            </ul>

            <Link
              to="/shop"
              className="mt-6 inline-flex items-center justify-center gap-2 bg-black hover:bg-[#CB006B] text-white px-5 py-2.5 text-[11px] poppins-bold uppercase tracking-[0.18em] transition-colors duration-300 w-fit"
            >
              <span>Explore Lookbook</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 sm:pt-8 border-t border-[#F4C2D7] gap-3 md:gap-0">
  <p className="text-gray-700 text-xs sm:text-[13px] poppins-medium text-center md:text-left">
    &copy; {currentYear} White Birch Beauty. All rights reserved.
  </p>
  <div className="flex items-center gap-6">
    <a
      href="https://genesysltd.co.uk"
      target="_blank"
      rel="noopener noreferrer"
      className="text-black text-[11px] sm:text-xs poppins-medium tracking-[0.1em]"
    >
      Developed by Genesys Tech UK
    </a>
  </div>
</div>

      </div>
    </footer>
  );
}