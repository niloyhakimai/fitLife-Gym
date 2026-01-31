"use client";
import React from "react";
import { motion } from "framer-motion";
import { Activity, Zap, Heart } from "lucide-react";

const programs = [
  {
    title: "Strength Training",
    desc: "Build muscle and power with our advanced lifting techniques.",
    icon: Zap,
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Cardio Blast",
    desc: "High intensity intervals to burn fat and boost endurance.",
    icon: Activity,
    img: "https://plus.unsplash.com/premium_photo-1661265933107-85a5dbd815af?w=500&auto=format&fit=crop"
  },
  {
    title: "Yoga & Flex",
    desc: "Improve mobility and find your inner peace.",
    icon: Heart,
    img: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2069&auto=format&fit=crop"
  }
];

export function Programs() {
  return (
    <section id="programs" className="py-24 bg-neutral-950 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white italic uppercase mb-4">
                Explore <span className="text-emerald-500">Programs</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
                We have everything you need to sculpt your body and mind.
            </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((item, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
                >
                    {/* Image */}
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 p-6 w-full">
                        <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center mb-4 text-white">
                            <item.icon />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                            {item.desc}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
}