"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { FaPlus, FaMinus, FaInstagram } from "react-icons/fa";
import { faqs } from "@/lib/faq";


export default function FAQ() {
  const { activeLang } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Prvo je automatski otvoreno

  const toggleFAQ = (index: number) => {
    // Ako klikne na već otvoreno, zatvara se. U suprotnom se otvara novo.
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-stone-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Split Screen Grid (1 kolona na mobilnom, 12-col grid na desktopu) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEVA STRANA: Naslov i Dugme (Lepljivo na desktopu) */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <span className="text-[#bc1888] font-bold uppercase tracking-[0.25em] text-xs sm:text-sm mb-3 block">
              {activeLang === "SR" ? "Informacije" : "Information"}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-stone-800 mb-6 leading-tight">
              {activeLang === "SR" ? "Često postavljana pitanja" : "Frequently Asked Questions"}
            </h2>
            <p className="text-stone-500 font-light text-base sm:text-lg mb-10 leading-relaxed">
              {activeLang === "SR" 
                ? "Sve što vas zanima o našim uslugama, zakazivanju i edukacijama na jednom mestu. Niste našli odgovor? Slobodno nas kontaktirajte." 
                : "Everything you need to know about our services, booking, and education in one place. Couldn't find your answer? Feel free to contact us."}
            </p>

            <a
              href="https://ig.me/m/kikarajic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full text-white font-medium shadow-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] transition-transform hover:scale-105 hover:shadow-[#bc1888]/30 group"
            >
              <FaInstagram size={20} className="group-hover:rotate-12 transition-transform" />
              {activeLang === "SR" ? "Pišite nam na Instagramu" : "Message us on Instagram"}
            </a>
          </div>

          {/* DESNA STRANA: Harmonika (Accordion) Lista Pitanja */}
          <div className="lg:col-span-8 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div 
                  key={faq.id} 
                  className={`border border-stone-200 rounded-3xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-stone-50/50 shadow-md border-[#bc1888]/30' : 'bg-white hover:border-stone-300'}`}
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between p-6 sm:p-8 text-left focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <h3 className={`font-serif text-lg sm:text-xl pr-4 transition-colors duration-300 ${isOpen ? 'text-[#bc1888]' : 'text-stone-800'}`}>
                      {activeLang === "SR" ? faq.questionSR : faq.questionEN}
                    </h3>
                    
                    {/* Animirana ikonica (+ i -) */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-[#bc1888] text-white' : 'bg-stone-100 text-stone-500'}`}
                    >
                      {isOpen ? <FaMinus size={14} /> : <FaPlus size={14} />}
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        {/* Odgovor (Koristimo whitespace-pre-line da bi prelomi redova kod edukacija radili) */}
                        <div className="px-6 pb-8 sm:px-8 pt-0 text-stone-600 font-light leading-relaxed whitespace-pre-line text-sm sm:text-base">
                          {activeLang === "SR" ? faq.answerSR : faq.answerEN}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}