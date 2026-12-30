
"use client";

import { motion } from "motion/react";

const reveal = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#070735] px-5 py-20 text-white md:px-10 md:py-28"
    >
      {/* Introduction panel */}
      <motion.div
        className="mx-auto grid max-w-[1470px] grid-cols-1 gap-12 rounded-[35px] border border-white/25 bg-white/[0.02] px-7 py-12 md:px-12 md:py-16 lg:grid-cols-2 lg:gap-20"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={reveal}>
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#C41220]">
            About the Project
          </p>

          <h2 className="max-w-[550px] text-4xl font-black uppercase leading-[1.05] md:text-6xl">
            Introducing
            <br />
            Trump 47
          </h2>

          <p className="mt-5 max-w-[420px] text-xl font-bold leading-tight text-[#C41220] md:text-2xl">
            A Digital Asset Project Built Around a Shared Vision.
          </p>
        </motion.div>

        <motion.div variants={reveal}>
          <h3 className="max-w-[550px] text-3xl font-bold leading-tight md:text-5xl">
            A project bringing people together through digital assets.
          </h3>

          <p className="mt-7 max-w-[550px] text-base leading-relaxed text-white/75 md:text-lg">
            Trump 47 introduces a community-driven digital asset
            concept. Explore the project, understand its purpose,
            and discover how to participate in the presale.
          </p>
        </motion.div>
      </motion.div>

      {/* Project story */}
      <div className="mx-auto mt-28 grid max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Artwork */}
        <motion.div
          className="aspect-[4/5] overflow-hidden border-4 border-[#C41220] bg-black"
          initial={{ opacity: 0, scale: 0.94, y: 35 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <img
            src="/images/iwon.jpeg"
            alt="Trump 47 promotional artwork"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Story */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p
            variants={reveal}
            className="mb-5 text-2xl font-bold leading-tight text-[#C41220] md:text-3xl"
          >
            A Shared Vision
          </motion.p>

          <motion.h2
            variants={reveal}
            className="text-4xl font-black uppercase leading-[1.05] md:text-6xl"
          >
            The Concept
            <br />
            Behind Trump 47
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mt-8 text-lg leading-relaxed text-white/75"
          >
            Trump 47 is a digital asset project built around a
            community-focused concept. The project brings together
            individuals interested in exploring its vision and
            participating in its digital asset presale.
          </motion.p>

          <motion.p
            variants={reveal}
            className="mt-6 text-base leading-relaxed text-white/60"
          >
            Participants should review the available project
            information and understand the risks associated with
            digital assets before participating.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
