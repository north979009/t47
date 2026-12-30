
"use client";

import Link from "next/link";
import { motion } from "motion/react";

const reveal = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050526] px-5 pb-8 pt-16 text-white md:px-10 md:pt-20">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Brand */}
          <motion.div variants={reveal} className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block text-3xl font-black tracking-tight transition-opacity hover:opacity-75"
            >
              <span>TRUMP</span>
              <span className="ml-2 text-[#C41220]">47</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
              Explore the Trump 47 digital asset project, learn about
              its concept, and discover the participation process.
            </p>
          </motion.div>

          {/* Explore */}
          <motion.div variants={reveal}>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
              Explore
            </h3>

            <div className="mt-5 flex flex-col items-start gap-4 text-sm text-white/55">
              <Link href="#about" className="footer-link transition-colors hover:text-white">
                About
              </Link>
              <Link href="#buy" className="footer-link transition-colors hover:text-white">
                How to Buy
              </Link>
              <Link href="#faq" className="footer-link transition-colors hover:text-white">
                FAQs
              </Link>
            </div>
          </motion.div>

          {/* Information */}
          <motion.div variants={reveal}>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em]">
              Information
            </h3>

            <div className="mt-5 flex flex-col items-start gap-4 text-sm text-white/55">
              <Link href="/privacy" className="footer-link transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="footer-link transition-colors hover:text-white">
                Terms & Conditions
              </Link>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          className="flex flex-col gap-3 pt-7 text-xs text-white/40 md:flex-row md:items-center md:justify-between"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p>
            © {new Date().getFullYear()} Trump 47. All rights reserved.
          </p>

          <p>Built around a shared vision.</p>
        </motion.div>
      </div>
    </footer>
  );
}
