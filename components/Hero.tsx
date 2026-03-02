'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://i.imgur.com/VCSwWZB.png"
          alt="Edifício Harmonia - Vila do Golf"
          fill
          className="object-contain object-top opacity-60 md:object-cover md:object-center"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-end pb-32 px-4 text-center text-white md:justify-center md:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <span className="mb-4 block font-serif text-lg uppercase tracking-[0.3em] text-amber-400 md:text-xl">
            Andar Alto • Vila do Golf • Ribeirão Preto/SP
          </span>
          <h1 className="font-serif text-5xl font-light leading-tight md:text-7xl lg:text-8xl">
            Edifício <span className="font-semibold text-amber-400">Harmonia</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mx-auto h-[1px] w-24 bg-amber-400/60 md:w-40"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-8 max-w-2xl font-light leading-relaxed text-gray-200 md:text-xl"
        >
          Viva em perfeita harmonia entre cidade, natureza e conforto em um dos endereços mais desejados de Ribeirão Preto. Ideal para morar ou investir.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#contato"
            className="group relative overflow-hidden rounded-full border border-amber-400 bg-transparent px-8 py-3 text-sm font-medium uppercase tracking-widest text-amber-400 transition-all hover:bg-amber-400 hover:text-black"
          >
            <span className="relative z-10">Agendar Visita</span>
          </a>
          <a
            href="#detalhes"
            className="group relative overflow-hidden rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-medium uppercase tracking-widest text-white backdrop-blur-sm transition-all hover:bg-white/10"
          >
            <span className="relative z-10">Conhecer o Imóvel</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 transform"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-white/50">Explore</span>
          <div className="h-12 w-[1px] bg-gradient-to-b from-amber-400 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
