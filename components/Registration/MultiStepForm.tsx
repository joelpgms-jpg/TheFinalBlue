"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";

const personalSchema = z.object({
  personal: z.object({
    fullName: z.string().min(2, "Required"),
    email: z.string().email("Invalid email"),
    phone: z.string().optional(),
    institution: z.string().optional(),
    department: z.string().optional(),
    year: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    linkedin: z.string().optional()
  })
});

const ideaSchema = z.object({
  idea: z.object({
    title: z.string().min(3, "Required"),
    problem: z.string().optional(),
    description: z.string().optional(),
    targetUsers: z.string().optional(),
    stage: z.string().optional(),
    discussedBefore: z.string().optional(),
    goals: z.string().optional(),
    guidanceNeeded: z.array(z.string()).optional(),
    notes: z.string().optional()
  }),
  confirmation: z.boolean().refine((v) => v === true, "You must confirm ownership")
});

type FormValues = z.infer<typeof personalSchema> & z.infer<typeof ideaSchema>;

export default function MultiStepForm() {
  const [step, setStep] = useState(0);
  const methods = useForm<FormValues>({
    resolver: zodResolver(step === 0 ? personalSchema : ideaSchema),
    mode: "onTouched",
    defaultValues: {
      personal: {},
      idea: {},
      confirmation: false
    } as any
  });

  const { register, handleSubmit, formState } = methods;

  async function onSubmit(data: any) {
    try {
      const res = await fetch("/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        alert("Congratulations!\nYour idea has been successfully registered.\nOur team will review your submission and contact you soon.");
        methods.reset();
        setStep(0);
      } else {
        const json = await res.json();
        alert("Error: " + (json?.error || "Unknown"));
      }
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
        {step === 0 && (
          <div className="card-glass p-6">
            <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
            <label className="block">Full Name</label>
            <input {...register("personal.fullName")} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6" />
            <label className="block mt-3">Email Address</label>
            <input {...register("personal.email")} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6" />
            <label className="block mt-3">Phone Number</label>
            <input {...register("personal.phone")} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6" />
            <div className="flex gap-2 mt-6">
              <button type="button" onClick={() => setStep(1)} className="btn-primary ml-auto">Next</button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="card-glass p-6">
            <h3 className="text-xl font-semibold mb-4">Idea Information</h3>
            <label className="block">Idea Title</label>
            <input {...register("idea.title")} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6" />
            <label className="block mt-3">Describe Your Idea</label>
            <textarea {...register("idea.description")} className="mt-1 w-full rounded-md p-2 bg-transparent border border-white/6" rows={5} />
            <label className="flex items-center gap-2 mt-4">
              <input type="checkbox" {...register("confirmation")} />
              <span>I confirm that this idea belongs to me and I agree to the event guidelines.</span>
            </label>

            <div className="flex gap-2 mt-6">
              <button type="button" onClick={() => setStep(0)} className="btn-ghost">Back</button>
              <button type="submit" className="btn-primary ml-auto">Submit My Idea</button>
            </div>
          </div>
        )}
      </motion.div>
    </form>
  );
}