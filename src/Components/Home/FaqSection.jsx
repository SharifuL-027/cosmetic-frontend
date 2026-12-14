import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Sparkles, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqData = [
  {
    id: 1,
    question: 'Are White Birch Beauty products cruelty-free and skin-friendly?',
    answer:
      'Yes, 100%. Every White Birch Beauty formula is cruelty-free, dermatologist-tested, and crafted with gentle, breathable ingredients suitable for all skin types—including sensitive skin.',
  },
  {
    id: 2,
    question: 'How long does the Liquid Foundation last on the skin?',
    answer:
      'Our 24 Hour Lasting Liquid Foundation is engineered for full-day wear with a natural, luminous finish. It resists humidity, transfer, and creasing without feeling heavy or clogging pores.',
  },
  {
    id: 3,
    question: 'Are your eye and lip products waterproof and smudge-proof?',
    answer:
      'Absolutely. Both our Scandal Eyes Eye Pencil and Waterproof Lipgloss / Kissproof Lip Liner feature long-wear, smudge-resistant pigments designed to stay vibrant from morning until night.',
  },
  {
    id: 4,
    question: 'How do I choose the right shade for my skin tone?',
    answer:
      'You can explore detailed shade swatches directly inside each product page in our Digital Catalog. If you need personalized shade-matching advice, tap the WhatsApp concierge icon at the bottom-right corner anytime.',
  },
  {
    id: 5,
    question: 'How should I care for my Facial Massage Roller and Makeup Sponge?',
    answer:
      'Cleanse your Makeup Sponge with mild soap and lukewarm water after every few uses and let it air-dry. For the Facial Massage Roller, gently wipe the stone with a soft damp cloth after each session and store it in a cool, dry place.',
  },
  {
    id: 6,
    question: 'How can I inquire about wholesale, retail, or product availability?',
    answer:
      'Visit any product page to send a direct product inquiry, or reach out to our team via WhatsApp or email at support@whitebirchbeauty.com for brand collaborations and stock inquiries.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(1);

  const toggleFaq = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full bg-white py-20 md:py-28 border-t border-gray-100 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl poppins-bold-italic tracking-tight uppercase text-black"
          >
            Frequently Asked <span className="text-[#CB006B]">Questions</span>
          </motion.h2>

          <p className="mt-4 text-xs sm:text-sm md:text-base poppins-normal text-gray-600 max-w-xl mx-auto leading-relaxed">
            Everything you need to know about our formulas, shade selection, and
            everyday beauty essentials.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className={`border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#CB006B] bg-[#FFF8FB] shadow-xs'
                    : 'border-gray-200 bg-[#F9F9F9] hover:border-gray-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-5 sm:px-7 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className={`text-sm sm:text-base poppins-bold tracking-wide transition-colors ${
                      isOpen ? 'text-[#CB006B]' : 'text-black'
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isOpen
                        ? 'bg-[#CB006B] text-white'
                        : 'bg-white text-black border border-gray-200'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-7 sm:pb-7 pt-1 border-t border-pink-100/80">
                        <p className="text-xs sm:text-sm md:text-[15px] poppins-medium text-gray-700 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Concierge Callout */}
        <div className="mt-12 sm:mt-14 bg-[#111111] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 border-l-4 border-[#f50083]">
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg poppins-bold-italic uppercase tracking-wide">
              Still Have A Question?
            </h3>
            <p className="text-xs sm:text-sm poppins-normal text-gray-300 mt-1">
              Explore our full collection or message our beauty team directly.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#CB006B] hover:bg-white hover:text-black text-white px-6 py-3 text-xs poppins-bold uppercase tracking-[0.2em] transition-colors duration-300 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Explore Catalog</span>
          </Link>
        </div>

      </div>
    </section>
  );
}