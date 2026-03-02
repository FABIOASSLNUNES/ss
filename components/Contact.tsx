'use client';

import { motion } from 'motion/react';
import { Phone, Mail, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden bg-black py-24 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fbbf24 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-6 font-serif text-4xl font-light md:text-6xl">
            Agende sua <span className="text-amber-400">Visita</span>
          </h2>
          <p className="mb-12 text-lg font-light text-gray-400">
            Descubra pessoalmente o que é viver em harmonia. Entre em contato com nossa especialista.
          </p>

          <div className="flex flex-col items-center justify-center gap-8 rounded-3xl border border-white/10 bg-white/5 p-12 backdrop-blur-sm md:flex-row md:gap-16">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-black">
                <Phone size={32} />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Ligue Agora</p>
              <p className="mt-1 text-xl font-medium text-white">(16) 99388-8175</p>
            </div>

            <div className="h-px w-full bg-white/10 md:h-24 md:w-px" />

            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white">
                <MessageCircle size={32} />
              </div>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-500">WhatsApp</p>
              <a 
                href="https://wa.me/5516993888175" 
                target="_blank" 
                rel="noopener noreferrer"
                className="mt-1 block text-xl font-medium text-white hover:text-green-400"
              >
                Falar com Malu Furquim
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
