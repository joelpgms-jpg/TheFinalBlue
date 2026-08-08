import Hero from "@/components/Hero";
import MultiStepForm from "@/components/Registration/MultiStepForm";
import FloatingGradient from "@/components/FloatingGradient";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <>
      <section className="relative">
        <FloatingGradient className="left-[-10%] top-[-20%] w-[520px] h-[520px] rounded-full bg-gradient-to-tr from-purple-600/40 to-indigo-400/30" />
        <Hero />
      </section>

      <section id="how" className="mt-12">
        <h2 className="text-3xl font-semibold mb-6">How It Works</h2>
        {/* timeline or summary (placeholder) */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card-glass p-6">
            <h3 className="font-semibold">Step 1</h3>
            <p className="text-slate-300">Register your idea</p>
          </div>
          <div className="card-glass p-6">
            <h3 className="font-semibold">Step 2</h3>
            <p className="text-slate-300">Team reviews your submission</p>
          </div>
          <div className="card-glass p-6">
            <h3 className="font-semibold">Step 3</h3>
            <p className="text-slate-300">Attend mentorship session</p>
          </div>
        </div>
      </section>

      <section id="register" className="mt-12">
        <h2 className="text-3xl font-semibold mb-6">Register Your Idea</h2>
        <div className="max-w-3xl">
          <MultiStepForm />
        </div>
      </section>
    </>
  );
}