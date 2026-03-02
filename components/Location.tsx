'use client';

import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="localizacao" className="bg-white py-24 text-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 block text-sm font-bold uppercase tracking-widest text-amber-600"
          >
            Localização Privilegiada
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl font-light text-gray-900 md:text-5xl"
          >
            O Epicentro do <span className="font-semibold italic text-amber-600">Luxo</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
          >
            Localizado no Vila do Golf, próximo ao Shopping Iguatemi, Ribeirão Shopping e Hospital Unimed.
            Um endereço que une conveniência e exclusividade.
          </motion.p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 shadow-2xl">
          <div className="relative h-[500px] w-full bg-gray-200">
            <iframe
              src="https://maps.google.com/maps?q=-21.2473813,-47.8329636&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
