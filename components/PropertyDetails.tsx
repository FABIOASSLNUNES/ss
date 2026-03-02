'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Check, Car, Home, Wind, Maximize, ShieldCheck, Maximize2, X, Leaf, Lightbulb, Sun, Droplets } from 'lucide-react';

const features = [
  { icon: Maximize, label: 'Planta 65 m²' },
  { icon: Home, label: '2 Suítes' },
  { icon: Wind, label: 'Varanda Gourmet' },
  { icon: Car, label: '2 Vagas' },
  { icon: ShieldCheck, label: 'Portaria 24h' },
];

const interiorGallery = [
  { src: 'https://i.imgur.com/hChwiRJ.jpeg', alt: 'Sala' },
  { src: 'https://i.imgur.com/MeHGG4Z.jpeg', alt: 'Suíte 1' },
  { src: 'https://i.imgur.com/APVPkVR.jpeg', alt: 'Suíte 2' },
  { src: 'https://i.imgur.com/O3RB9WX.jpeg', alt: 'Banheiro de Visita' },
];

export default function PropertyDetails() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="detalhes" className="bg-neutral-900 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-amber-400">
              O Apartamento
            </span>
            <h2 className="mb-8 font-serif text-4xl font-light leading-tight md:text-5xl">
              Características do <br />
              <span className="text-amber-400">Imóvel</span>
            </h2>
            <p className="mb-8 text-lg font-light leading-relaxed text-gray-400">
              Localizado no Vila do Golf, o Edifício Harmonia une arquitetura contemporânea, lazer completo e plantas inteligentes.
            </p>

            <ul className="space-y-4">
              {[
                'Sala para 2 ambientes',
                'Varanda gourmet com ponto de gás',
                'Lavabo',
                'Área técnica individualizada',
                'Preparação para ar-condicionado na sala e dormitórios',
                'Janelas com persiana integrada blackout',
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/20 text-amber-400">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center transition-all hover:border-amber-400/50 hover:bg-white/10"
              >
                <feature.icon className="mb-4 h-8 w-8 text-amber-400 transition-transform group-hover:scale-110" />
                <span className="text-sm font-medium uppercase tracking-wide text-gray-300">
                  {feature.label}
                </span>
              </motion.div>
            ))}
            
            {/* Price Card */}
            <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.5 }}
               className="col-span-2 flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 p-8 text-center shadow-lg shadow-amber-900/20 sm:col-span-1"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-black/60">Valor de Venda</span>
              <span className="mt-1 font-serif text-2xl font-bold text-white">R$ 530.000,00</span>
              <span className="mt-2 text-[10px] uppercase tracking-wide text-white/80">Condomínio R$ 670,00 • IPTU R$ 530,00</span>
            </motion.div>
          </div>
        </div>

        {/* Sustainability Section */}
        <div className="mt-24 border-t border-white/10 pt-24">
          <div className="mb-12 text-center">
            <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-emerald-400">
              Sustentabilidade
            </span>
            <h3 className="font-serif text-3xl font-light text-white">
              Compromisso com o <span className="italic text-emerald-400">Futuro</span>
            </h3>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Droplets, label: 'Medidores individuais de água, gás e energia' },
              { icon: Lightbulb, label: 'Iluminação LED nas áreas comuns' },
              { icon: Sun, label: 'Aproveitamento de luz natural' },
              { icon: Leaf, label: 'Sistema de economia de água' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center rounded-2xl border border-white/5 bg-white/5 p-8 text-center transition-colors hover:bg-white/10"
              >
                <item.icon className="mb-4 h-10 w-10 text-emerald-400" strokeWidth={1.5} />
                <p className="text-sm font-medium text-gray-300">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interior Gallery */}
        <div className="mt-24">
          <div className="mb-12 text-center">
            <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-amber-400">
              Galeria do Apartamento
            </span>
            <h3 className="font-serif text-3xl font-light text-white">
              Conheça os <span className="italic text-amber-400">Ambientes</span>
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {interiorGallery.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedImage(img.src)}
                className="group relative h-[300px] w-full cursor-pointer overflow-hidden rounded-2xl shadow-lg"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 transition-opacity group-hover:opacity-90" />
                <div className="absolute bottom-6 left-6">
                  <p className="font-serif text-xl font-medium text-white">{img.alt}</p>
                </div>
                <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Maximize2 size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-xl">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 text-white/50 hover:text-white"
          >
            <X size={40} />
          </button>
          <div className="relative h-full max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-lg">
            <Image
              src={selectedImage}
              alt="Ampliada"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
