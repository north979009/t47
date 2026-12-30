
"use client";

import Link from "next/link";
import { motion } from "motion/react";

const reveal = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

export default function BuySection() {
  return (
    <section
      id="buy"
      className="bg-[#F5F5F3] px-5 py-24 text-[#070735] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          className="grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={reveal}>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#C41220]">
              Presale Participation
            </p>

            <h2 className="text-4xl font-black uppercase leading-[1.02] tracking-tight md:text-7xl">
              Interested in
              <span className="block text-[#C41220]">
                Participating?
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={reveal}
            className="max-w-[480px] text-base leading-8 text-[#070735]/65 md:text-lg"
          >
            Every participant deserves clear information before
            making a decision. Connect with a Trump47 representative
            to learn about the presale process and the steps involved
            in participation.
          </motion.p>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-8 border-t border-[#070735]/15 pt-8 md:grid-cols-3"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={reveal}>
            <span className="text-sm font-bold text-[#C41220]">01</span>
            <h3 className="mt-5 text-xl font-black uppercase">
              Start a Conversation
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#070735]/60">
              Contact our support team and let us know you're
              interested in the Trump47 presale.
            </p>
          </motion.div>

          <motion.div variants={reveal}>
            <span className="text-sm font-bold text-[#C41220]">02</span>
            <h3 className="mt-5 text-xl font-black uppercase">
              Understand the Process
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#070735]/60">
              Speak with a representative about participation,
              requirements and available payment instructions.
            </p>
          </motion.div>

          <motion.div variants={reveal}>
            <span className="text-sm font-bold text-[#C41220]">03</span>
            <h3 className="mt-5 text-xl font-black uppercase">
              Decide Your Next Step
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#070735]/60">
              Review the information provided and decide whether
              you wish to proceed.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 flex flex-col items-start justify-between gap-8 bg-[#070735] p-8 text-white md:flex-row md:items-center md:p-12"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#C41220]">
              Trump47 Support
            </p>

            <h3 className="mt-4 text-3xl font-black uppercase md:text-4xl">
              Let's Talk Participation.
            </h3>

            <p className="mt-4 max-w-[520px] text-sm leading-7 text-white/60">
              Have questions about the presale? Our representatives
              are available to help you understand the process.
            </p>
          </div>

          <Link
            href="/support"
            className="inline-flex min-h-[60px] shrink-0 items-center justify-center bg-[#C41220] px-8 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#A50F1A]"
          >
            Speak to a Representative
            <span className="ml-3">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
