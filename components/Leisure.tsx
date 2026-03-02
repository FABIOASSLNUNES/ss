'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { Waves, Dumbbell, PartyPopper, Beer, Utensils, Briefcase, ShoppingBasket, Shirt, Sparkles, Gamepad2, Maximize2, X } from 'lucide-react';

const amenities = [
  { icon: Waves, label: 'Piscina Adulto & Infantil' },
  { icon: Dumbbell, label: 'Academia Completa' },
  { icon: PartyPopper, label: 'Salão de Festas' },
  { icon: Beer, label: 'Pub Exclusivo' },
  { icon: Utensils, label: 'Espaço Gourmet' },
  { icon: Briefcase, label: 'Coworking' },
  { icon: ShoppingBasket, label: 'Home Market' },
  { icon: Shirt, label: 'Lavanderia' },
  { icon: Sparkles, label: 'Spa & Beauty Care' },
  { icon: Gamepad2, label: 'Playground & Games' },
];

const gallery = [
  { src: 'https://i.imgur.com/8jnE0mL.png', alt: 'Fachada' },
  { src: 'https://i.imgur.com/oBWuISv.jpeg', alt: 'Piscina' },
  { src: 'https://i.imgur.com/F24T5Ot.jpeg', alt: 'Piscina' },
  { src: 'https://i.imgur.com/oV9VeTz.jpeg', alt: 'Piscina' },
  { src: 'https://i.imgur.com/AnmsfZf.png', alt: 'Academia Completa' },
  { src: 'https://i.imgur.com/rXbLouK.jpeg', alt: 'Academia' },
  { src: 'https://i.imgur.com/BUBEe46.jpeg', alt: 'SPA' },
  { src: 'https://i.imgur.com/FOFntiR.jpeg', alt: 'Área de Churrasco' },
  { src: 'https://i.imgur.com/dtscktj.png', alt: 'Área de Churrasco' },
  { src: 'https://i.imgur.com/9eyMYSY.png', alt: 'Área de Churrasco' },
  { src: 'https://i.imgur.com/bonKOg5.jpeg', alt: 'Salão de Jogos' },
  { src: 'https://projeto9.com.br/wp-content/uploads/2025/04/Harmonia-Final-10.jpg', alt: 'Brinquedoteca' },
  { src: 'https://i.imgur.com/UX2iPKl.jpeg', alt: 'Coworking' },
  { src: 'https://i.imgur.com/cLBe26r.jpeg', alt: 'Coworking' },
  { src: 'https://i.imgur.com/PlKNAel.jpeg', alt: 'Quadra de Areia' },
  { src: 'https://i.imgur.com/qsTkX3A.jpeg', alt: 'Área Externa' },
];

export default function Leisure() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="lazer" className="bg-neutral-100 py-24 text-neutral-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-amber-600">
            Lazer Completo
          </span>
          <h2 className="font-serif text-4xl font-light text-gray-900 md:text-5xl">
            Um Clube Privativo <br />
            <span className="italic text-gray-500">aos seus pés</span>
          </h2>
        </div>

        <div className="mb-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {amenities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group flex flex-col items-center justify-center rounded-xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-900/5"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-600 group-hover:text-white">
                <item.icon size={24} strokeWidth={1.5} />
              </div>
              <span className="text-center text-sm font-medium text-gray-700 group-hover:text-gray-900">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gallery.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              onClick={() => setSelectedImage(img.src)}
              className="group relative h-[250px] w-full cursor-pointer overflow-hidden rounded-2xl shadow-lg md:h-[300px]"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 transition-opacity group-hover:opacity-80" />
              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl font-medium text-white">{img.alt}</p>
              </div>
              <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                <Maximize2 size={16} />
              </div>
            </motion.div>
          ))}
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
