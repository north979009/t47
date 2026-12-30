
"use client";

import { motion } from "motion/react";

const headlineContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const headlineLine = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  return (
    <section className="bg-[#F5F5F3] px-4 pb-8 pt-32 md:px-8 md:pt-36">
      <div className="relative mx-auto max-w-[1470px] overflow-hidden rounded-[28px] bg-[#070735] text-white md:rounded-[36px]">

        <div className="grid min-h-[620px] grid-cols-1 items-center lg:grid-cols-[1.05fr_0.95fr]">

          {/* Animated Headline */}
          <motion.div
            className="relative z-10 px-7 py-12 md:px-12 lg:py-16 xl:px-16"
            variants={headlineContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 className="max-w-[750px] text-6xl font-black uppercase leading-[0.92] tracking-[-0.055em] sm:text-7xl md:text-8xl xl:text-[104px]">
              <motion.span className="block" variants={headlineLine}>
                TRUMP'S
              </motion.span>

              <motion.span
                className="block text-[#C41220]"
                variants={headlineLine}
              >
                SECOND
              </motion.span>

              <motion.span className="block" variants={headlineLine}>
                COIN
              </motion.span>

              <motion.span className="block" variants={headlineLine}>
                LAUNCH.
              </motion.span>
            </motion.h1>
          </motion.div>

          {/* Animated Hero Image */}
          <motion.div
            className="relative min-h-[440px] overflow-hidden lg:min-h-[620px]"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="absolute inset-0 z-10 hidden bg-gradient-to-r from-[#070735] via-[#070735]/30 to-transparent lg:block" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#070735] via-transparent to-transparent lg:hidden" />

            <img
              src="/images/trump47-hero.png"
              alt="Official presidential portrait of Donald Trump"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </motion.div>
        </div>

        {/* Animated Bottom Statement */}
        <motion.div
          className="relative z-20 border-t border-white/10 px-7 py-7 md:px-12 lg:px-16"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 1.1,
            ease: "easeOut",
          }}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="max-w-[650px] text-lg font-light leading-relaxed text-white/75 md:text-xl">
              Celebrating the achievements of Donald J. Trump as the 47th President of the United States.
            </p>

            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
              Trump47
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
