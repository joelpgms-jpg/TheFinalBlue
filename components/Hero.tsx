import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import FloatingGradient from "./FloatingGradient";

export default function Hero() {
  return (
    <section className="min-h-[72vh] flex items-center justify-center relative overflow-hidden">
      <FloatingGradient className="left-[-10%] top-[-20%] w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-purple-600/40 to-indigo-400/30" />
      <div className="relative z-10 w-full max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="text-center lg:text-left">
            <motion.h1 className="text-4xl md:text-6xl font-extrabold leading-tight" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>Every Great Startup Begins with an Idea.</motion.h1>
            <motion.p className="mt-6 text-lg md:text-xl text-slate-300" initial={{ opacity: 0.7 }} animate={{ opacity: 1 }}>
              Have an idea but don't know where to start? Join our Idea Validation & Mentorship Program and meet entrepreneurs, startup founders, investors, and industry experts who will help you transform your idea into reality.
            </motion.p>

            <div className="mt-8 flex justify-center gap-4 lg:justify-start">
              <a href="#register" className="btn-primary">Register Your Idea</a>
              <a href="#how" className="btn-ghost">Learn More</a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl shadow-blue-950/40">
            <Image
              src="/hero-banner.png"
              alt="The Blue Ocean Entrepreneurship Cell"
              width={1536}
              height={1024}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}