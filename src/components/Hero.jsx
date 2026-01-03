"use client";

import { motion } from "framer-motion";
import SignupCard from "./SignupCard";

/* Split text into animated words */
const headingWords = [
  "Learn",
  "data",
  "&",
  "AI",
  "skills",
  "for",
  "the",
  "future"
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const wordVariant = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-40 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

      {/* LEFT */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Animated Heading */}
        <motion.h3
          className="text-4xl md:text-5xl font-bold leading-tight flex flex-wrap gap-x-3"
        >
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariant}
              className="relative bg-gradient-to-r from-green-400 via-sky-400 to-purple-500 bg-[length:300%_300%] animate-gradient bg-clip-text text-transparent"
              animate={{
                y: [0, -3, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h3>

        {/* Description */}
        <motion.p
          variants={wordVariant}
          className="mt-6 text-slate-400 max-w-lg text-lg"
        >
          Build job-ready skills in{" "}
          <span className="text-white">Python</span>,{" "}
          <span className="text-white">AI</span>,{" "}
          <span className="text-white">ChatGPT</span>,{" "}
          <span className="text-white">SQL</span>,{" "}
          <span className="text-white">Power BI</span> and more —
          guided by industry experts.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={wordVariant}
          className="mt-10 flex flex-wrap gap-4"
        >
          <motion.button
            whileHover={{
              scale: 1.06,
              boxShadow: "0px 14px 40px rgba(56,189,248,0.55)"
            }}
            whileTap={{ scale: 0.96 }}
            className="px-7 py-3 rounded-xl font-bold bg-gradient-to-r from-green-400 to-sky-400 text-black cursor-pointer"
          >
            Start Learning for Free
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3 rounded-xl border border-white/30 hover:bg-white/10 transition cursor-pointer"
          >
            DataCamp for Business
          </motion.button>
        </motion.div>

        {/* Trust */}
        <motion.div
          variants={wordVariant}
          className="mt-12 flex gap-10 text-sm text-slate-400"
        >
          <div>
            <p className="text-2xl font-bold text-white">15M+</p>
            <p>Learners worldwide</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">500+</p>
            <p>Expert-led courses</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">97%</p>
            <p>Career impact</p>
          </div>
        </motion.div>
      </motion.div>

      {/* RIGHT */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.4 }}
      >
        <SignupCard />
      </motion.div>
    </section>
  );
}
