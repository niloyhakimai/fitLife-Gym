"use client";
import React from "react";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral-900 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* CTA Banner */}
        <div className="bg-emerald-600 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 mb-20 relative overflow-hidden">
            <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-black text-white uppercase italic mb-2">Ready to Start?</h2>
                <p className="text-emerald-100">Join now and get 50% off your first month.</p>
            </div>
            <button className="relative z-10 px-8 py-3 bg-white text-emerald-900 font-bold rounded-full hover:bg-neutral-100 transition flex items-center gap-2">
                JOIN TODAY <ArrowRight size={18} />
            </button>
            {/* Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-12">
            
            {/* Brand */}
            <div className="col-span-1 md:col-span-1">
                <div className="text-2xl font-black text-white italic tracking-tighter mb-4">
                    FIT<span className="text-emerald-500">LIFE</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    Pushing boundaries and sculpting bodies since 2015. Your journey to greatness starts here.
                </p>
                <div className="flex gap-4">
                    <SocialIcon icon={<Facebook size={18} />} />
                    <SocialIcon icon={<Instagram size={18} />} />
                    <SocialIcon icon={<Twitter size={18} />} />
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h4 className="text-white font-bold mb-6">QUICK LINKS</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                    <FooterLink text="About Us" />
                    <FooterLink text="Our Trainers" />
                    <FooterLink text="Classes" />
                    <FooterLink text="Pricing Plans" />
                </ul>
            </div>

            {/* Support */}
            <div>
                <h4 className="text-white font-bold mb-6">SUPPORT</h4>
                <ul className="space-y-3 text-gray-400 text-sm">
                    <FooterLink text="FAQs" />
                    <FooterLink text="Privacy Policy" />
                    <FooterLink text="Terms & Conditions" />
                    <FooterLink text="Contact Support" />
                </ul>
            </div>

            {/* Contact Info */}
            <div>
                <h4 className="text-white font-bold mb-6">CONTACT US</h4>
                <ul className="space-y-4 text-gray-400 text-sm">
                    <li className="flex items-start gap-3">
                        <MapPin className="text-emerald-500 shrink-0" size={18} />
                        <span>123 Fitness Blvd, Muscle City, CA 90210</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Phone className="text-emerald-500 shrink-0" size={18} />
                        <span>+1 (800) 123-4567</span>
                    </li>
                    <li className="flex items-center gap-3">
                        <Mail className="text-emerald-500 shrink-0" size={18} />
                        <span>support@fitlife.com</span>
                    </li>
                </ul>
            </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 text-center text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} FitLife Gym. All rights reserved. Designed for Power.
        </div>
      </div>
    </footer>
  );
}

// Helper Components for Cleaner Code
function SocialIcon({ icon }: { icon: React.ReactNode }) {
    return (
        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white transition-all">
            {icon}
        </a>
    );
}

function FooterLink({ text }: { text: string }) {
    return (
        <li>
            <a href="#" className="hover:text-emerald-500 transition-colors">{text}</a>
        </li>
    );
}