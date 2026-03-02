'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const images = [
  {
    src: 'https://i.imgur.com/p1J9HiD.jpeg',
    alt: 'Varanda Gourmet',
    highlight: true,
  },
  {
    src: 'https://i.imgur.com/GZVWZCd.png',
    alt: 'Varanda Gourmet',
    highlight: false,
  },
  {
    src: 'https://i.imgur.com/IcjhhhV.jpeg',
    alt: 'Vista da Varanda',
    highlight: false,
  },
  {
    src: 'https://i.imgur.com/QqJpdcg.jpeg',
    alt: 'Cozinha',
    highlight: false,
  },
  {
    src: 'https://i.imgur.com/aIpkBOs.jpeg',
    alt: 'Integração Sala',
    highlight: false,
  },
];

export default function GourmetBalcony() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="varanda" className="bg-white py-24 text-black">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <span className="mb-4 block text-sm font-bold uppercase tracking-widest text-amber-600">
            Exclusividade
          </span>
          <h2 className="font-serif text-4xl font-light text-gray-900 md:text-5xl">
            Varanda Gourmet: <span className="italic text-amber-600">Seu Refúgio</span>
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {images.map((img, index) => (
            <motion.div
              key={index}
              className="relative cursor-pointer overflow-hidden rounded-2xl shadow-2xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              onClick={() => setSelectedImage(img.src)}
            >
              <div className="group relative h-[400px] w-full md:h-[600px] lg:h-[700px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
                
                <div className="absolute bottom-6 left-6 rounded-lg bg-white/90 px-6 py-3 backdrop-blur-sm">
                  {index === 0 && (
                    <p className="mb-1 text-xs font-bold uppercase tracking-widest text-amber-600">Destaque</p>
                  )}
                  <p className="font-serif text-xl font-medium text-gray-900">{img.alt}</p>
                </div>

                <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                  <Maximize2 size={24} />
                </div>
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
