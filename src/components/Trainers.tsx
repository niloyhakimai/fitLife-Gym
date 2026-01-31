"use client";
import React from "react";
import { motion } from "framer-motion";
import { Instagram, Twitter, Linkedin } from "lucide-react";

const trainers = [
  {
    name: "Alex Stone",
    role: "Strength Coach",
    img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop",
  },
  {
    name: "Sarah Connors",
    role: "Yoga & Mobility",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
  },
  {
    name: "Mike Tyson",
    role: "Boxing Expert",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop",
  },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-neutral-950 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white italic uppercase mb-4">
                Expert <span className="text-emerald-500">Trainers</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto">
                Train with the best. Our certified coaches are here to push your limits.
            </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
                <motion.div 
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 }}
                    className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                >
                    {/* Image */}
                    <img 
                        src={trainer.img} 
                        alt={trainer.name} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" 
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 p-6 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="text-3xl font-black text-white uppercase italic">{trainer.name}</h3>
                        <p className="text-emerald-400 font-bold mb-4">{trainer.role}</p>
                        
                        {/* Social Icons (Slide Up) */}
                        <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            <button className="p-2 bg-white/10 hover:bg-emerald-600 text-white rounded-full transition-colors backdrop-blur-sm">
                                <Instagram size={18} />
                            </button>
                            <button className="p-2 bg-white/10 hover:bg-emerald-600 text-white rounded-full transition-colors backdrop-blur-sm">
                                <Twitter size={18} />
                            </button>
                            <button className="p-2 bg-white/10 hover:bg-emerald-600 text-white rounded-full transition-colors backdrop-blur-sm">
                                <Linkedin size={18} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
}