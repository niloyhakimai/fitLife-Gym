"use client";
import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
    { name: "BASIC", price: "29", features: ["Access to Gym", "Locker Room", "Free Wifi"] },
    { name: "PRO", price: "59", features: ["All Basic Features", "Personal Trainer", "Diet Plan", "Group Classes"], featured: true },
    { name: "ELITE", price: "99", features: ["All Pro Features", "Spa & Sauna", "VIP Lounge", "Massage Therapy"] },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black px-4 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-600/10 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white italic uppercase mb-4">
                Membership <span className="text-emerald-500">Plans</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
                <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-8 rounded-2xl border ${plan.featured ? 'border-emerald-500 bg-neutral-900 shadow-[0_0_30px_rgba(16,185,129,0.2)]' : 'border-white/10 bg-neutral-900/50'} flex flex-col`}
                >
                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="text-4xl font-black text-white mb-6">
                        ${plan.price}<span className="text-sm font-normal text-gray-400">/mo</span>
                    </div>

                    <ul className="space-y-4 mb-8 flex-1">
                        {plan.features.map((f, index) => (
                            <li key={index} className="flex items-center gap-3 text-gray-300 text-sm">
                                <span className="bg-emerald-500/20 text-emerald-500 p-1 rounded-full"><Check size={12} /></span>
                                {f}
                            </li>
                        ))}
                    </ul>

                    <button className={`w-full py-3 rounded-full font-bold transition-all ${plan.featured ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-white text-black hover:bg-gray-200'}`}>
                        CHOOSE PLAN
                    </button>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}