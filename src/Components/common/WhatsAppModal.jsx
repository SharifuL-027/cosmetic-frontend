import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles } from 'lucide-react';

// WhatsApp SVG Icon
const WhatsAppIcon = ({ className = 'w-6 h-6' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.459 3.475 1.331 4.988L2 22l5.188-1.361a9.927 9.927 0 0 0 4.843 1.258h.004c5.515 0 9.969-4.453 9.969-9.969 0-2.663-1.037-5.167-2.92-7.05A9.904 9.904 0 0 0 12.031 2zm5.822 14.129c-.245.691-1.425 1.321-1.976 1.404-.506.076-1.146.108-1.849-.116-.427-.136-.975-.317-1.676-.62-2.948-1.272-4.873-4.241-5.02-4.437-.147-.196-1.199-1.595-1.199-3.043 0-1.448.758-2.16 1.028-2.455.27-.295.589-.368.785-.368.196 0 .392.002.564.01.181.009.424-.069.663.506.245.589.834 2.037.908 2.184.073.147.122.319.024.515-.098.196-.147.319-.294.491-.147.172-.309.384-.441.515-.147.147-.3.307-.129.601.172.295.762 1.257 1.636 2.036 1.124 1.002 2.072 1.313 2.367 1.46.295.147.466.123.638-.074.172-.196.736-.859.932-1.154.196-.295.392-.246.662-.147.27.098 1.718.81 2.012.957.295.147.491.221.564.344.074.123.074.712-.171 1.403z" />
  </svg>
);

const quickQuestions = [
  'Tell me about your Foundation shades',
  'Which products are waterproof?',
  'I need help choosing a product',
];

export default function WhatsAppModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  // Replace with your actual WhatsApp number (country code + number, no '+' or spaces)
  const WHATSAPP_NUMBER = '442071234567';

  const openWhatsAppWithText = (textToSend) => {
    const finalMsg =
      textToSend.trim() ||
      'Hello White Birch Beauty! I would like to inquire about your products.';
    const encodedMsg = encodeURIComponent(finalMsg);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`,
      '_blank',
      'noopener,noreferrer'
    );
    setMessage('');
    setIsOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    openWhatsAppWithText(message);
  };

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-end">
      {/* Chat Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mb-4 w-[calc(100vw-2.5rem)] max-w-87.5 bg-white border border-gray-200 shadow-[0_20px_50px_rgba(0,0,0,0.16)] rounded-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="bg-[#111111] text-white px-5 py-4 flex items-center justify-between border-b-[3px] border-[#CB006B]">
              <div className="flex items-center gap-3">
                <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#CB006B] text-white shrink-0">
                  
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] ring-2 ring-[#111111]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm poppins-bold uppercase tracking-wider text-white">
                    White Birch Beauty
                  </h4>
                  <p className="text-[11px] poppins-normal text-gray-300 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] inline-block" />
                    Online • Replies instantly
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white p-1 transition-colors cursor-pointer"
                aria-label="Close WhatsApp Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 sm:p-5 bg-[#FAF7F9] space-y-4">
              {/* Brand Greeting Bubble */}
              <div className="bg-white border border-pink-100 rounded-2xl rounded-tl-xs p-3.5 shadow-2xs">
                <p className="text-xs poppins-bold text-[#CB006B] uppercase tracking-wider mb-1">
                  Beauty Concierge
                </p>
                <p className="text-xs sm:text-[13px] poppins-normal text-gray-700 leading-relaxed">
                  Hi there! Need help finding your perfect shade or exploring our
                  signature collection? Message us directly on WhatsApp.
                </p>
              </div>

              {/* Quick Tap Prompts */}
              <div className="space-y-1.5">
                <p className="text-[10px] poppins-bold uppercase tracking-[0.18em] text-gray-400 px-1">
                  Quick Inquiries
                </p>
                <div className="flex flex-col gap-1.5">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => openWhatsAppWithText(q)}
                      className="text-left text-xs poppins-medium text-gray-800 bg-white hover:bg-[#CB006B] hover:text-white border border-gray-200 hover:border-[#CB006B] px-3.5 py-2 rounded-xl transition-colors duration-200 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white border-t border-gray-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 text-xs sm:text-sm poppins-normal text-black placeholder-gray-400 bg-gray-50 border border-gray-200 focus:border-[#CB006B] focus:bg-white rounded-full px-4 py-2.5 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shrink-0 shadow-sm transition-transform hover:scale-105 cursor-pointer"
                aria-label="Send on WhatsApp"
              >
                <Send className="w-4 h-4 -ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Corner Trigger Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-[0_10px_25px_rgba(37,211,102,0.4)] transition-colors cursor-pointer"
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <WhatsAppIcon className="w-6 h-6 shrink-0" />
            <span className="hidden sm:inline text-xs poppins-bold uppercase tracking-wider pr-0.5">
              Chat With Us
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}