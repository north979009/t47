
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    question: "What is Trump47 about?",
    answer:
      "Trump47 is a digital asset project celebrating the achievements of Donald J. Trump as the 47th President of the United States. Explore the website to learn more about the project.",
  },
  {
    question: "Where can I learn more about the project?",
    answer:
      "You can explore the information available on this website or speak directly with one of our representatives for further details.",
  },
  {
    question: "How do I express my interest in the presale?",
    answer:
      "Simply contact our support team. A representative will be available to discuss the process and guide you through the next steps.",
  },
  {
    question: "Can I speak to someone before participating?",
    answer:
      "Absolutely. You can connect with a Trump47 representative, ask questions and request clarification before deciding whether to participate.",
  },
  {
    question: "Where can I find official assistance?",
    answer:
      "Our official support page is the primary point of contact for enquiries and assistance relating to Trump47.",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 25 },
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

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[#070735] px-5 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto max-w-[1000px]">

        <motion.div
          className="mb-14 max-w-[650px]"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p
            variants={reveal}
            className="text-sm font-bold uppercase tracking-[0.3em] text-[#C41220]"
          >
            A Few Things to Know
          </motion.p>

          <motion.h2
            variants={reveal}
            className="mt-5 text-4xl font-black uppercase leading-tight md:text-6xl"
          >
            Frequently Asked
            <span className="block text-[#C41220]">Questions.</span>
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mt-5 text-base leading-7 text-white/50"
          >
            Learn more about the project and how to get in touch.
          </motion.p>
        </motion.div>

        <motion.div
          className="border-t border-white/15"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                variants={reveal}
                className="border-b border-white/15"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span className="text-base font-semibold md:text-lg">
                    {faq.question}
                  </span>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-2xl font-light text-[#C41220]"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.35, ease: "easeInOut" },
                        opacity: { duration: 0.25 },
                      }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[750px] pb-7 text-sm leading-7 text-white/55">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm text-white/50">
            Still have questions? Our representatives are here to help.
          </p>

          <Link
            href="/support"
            className="inline-flex min-h-[52px] items-center justify-center bg-[#C41220] px-7 text-sm font-bold uppercase tracking-wide transition-colors hover:bg-[#A50F1A]"
          >
            Contact Support →
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
