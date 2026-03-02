'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageCircle } from 'lucide-react';

const navLinks = [
  { name: 'O Empreendimento', href: '#empreendimento' },
  { name: 'Varanda Gourmet', href: '#varanda' },
  { name: 'Detalhes', href: '#detalhes' },
  { name: 'Lazer', href: '#lazer' },
  { name: 'Localização', href: '#localizacao' },
];

export default function BottomNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Show bottom nav only after scrolling down a bit
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappMessage = "Olá, vim do site e quero mais informações sobre o apartamento no Edifício Harmonia";
  const whatsappUrl = `https://wa.me/5516993687853?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden"
        >
          <div className="relative flex items-center justify-between rounded-full border border-white/20 bg-black/80 px-4 py-3 shadow-2xl backdrop-blur-xl">
            
            {/* Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* WhatsApp Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-green-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-green-500/30 transition-transform hover:scale-105 active:scale-95"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </a>

            {/* Expandable Menu */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  className="absolute bottom-full left-0 mb-4 w-64 overflow-hidden rounded-2xl border border-white/10 bg-black/95 shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex flex-col py-2">
                    {navLinks.map((link) => (
                      <button
                        key={link.name}
                        onClick={() => scrollTo(link.href)}
                        className="px-6 py-3 text-left text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-amber-400"
                      >
                        {link.name}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
