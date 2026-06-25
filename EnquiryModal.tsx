/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

export const About: React.FC = () => {
  const points = [
    {
      title: "Structured level-wise learning",
      desc: "Comprehensive modules aligned strictly with the official CEFR syllabus (A1 to B2)."
    },
    {
      title: "Clear grammar explanation",
      desc: "Simplifying difficult German declensions, verb endings, and sentence positioning structures."
    },
    {
      title: "Regular speaking practice",
      desc: "Dedicated interactive conversational circles every single week to boost speaking confidence."
    },
    {
      title: "Guidance for Germany-related goals",
      desc: "Complete path mentorship for your student visas, Ausbildung registrations, or corporate job goals."
    }
  ];

  return (
    <section
      id="about-us"
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* LEFT COLUMN: Professional Portrait Area for Rajveer Sir */}
          <div className="lg:col-span-5 order-first">
            <div className="relative max-w-sm mx-auto lg:mr-auto">
              
              {/* Back Gold Border Accent decoration */}
              <div className="absolute -inset-3 rounded-2xl border-2 border-brand-gold/20 scale-95 translate-x-4 translate-y-4 -z-10" />

              {/* Image Container with precise rounded edges and shadows */}
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-brand-border/60 bg-brand-charcoal shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=750&q=80"
                  alt="Rajveer Sir - Lead German Trainer"
                  className="w-full h-full object-cover object-top scale-105 hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual shade gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent opacity-60" />
                
                {/* Text overlay flag */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-[12px] p-4 rounded-lg shadow-md border border-white/20 text-left">
                  <h4 className="font-display font-extrabold text-brand-charcoal text-base">
                    Rajveer Sir
                  </h4>
                  <p className="text-xs text-brand-red font-bold font-sans tracking-wide uppercase mt-0.5">
                    Lead German Trainer & Founder
                  </p>
                  <p className="text-[10px] text-gray-500 font-sans mt-1">
                    Goethe Certified Educator · 8+ Years Experience
                  </p>
                </div>
              </div>

              {/* Small floating badge */}
              <div className="absolute -top-3 -right-3 bg-[#A61D24] text-[#FDFCF9] font-display font-bold text-xs px-4 py-2 rounded-full shadow-lg border border-[#A61D24]/20">
                100% Success Rate
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Copy and Features list */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#A61D24] uppercase mb-3">
              ABOUT EASY GERMAN
            </span>
            <h2 className="font-display font-extrabold text-[32px] md:text-[40px] leading-tight tracking-tight text-brand-charcoal mb-6">
              A highly practical, result-driven approach to learning German.
            </h2>
            
            <p className="text-sm md:text-base text-gray-600 leading-relaxed font-sans mb-8">
              Easy German by Rajveer Sir provides highly structured, student-focused German language training from levels A1 to B2. The entire philosophy is built around helping you understand the grammar logically from first principles, communicate in daily life with absolute confidence, and clear the official examinations (Goethe-Institut/ÖSD) to secure your study, Ausbildung, or work visa in Germany.
            </p>

            {/* Structured Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 w-full mb-10">
              {points.map((pt, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <h5 className="font-display font-extrabold text-[#111111] text-sm md:text-base">
                      {pt.title}
                    </h5>
                    <p className="text-xs md:text-sm text-gray-500 font-sans mt-1">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Guidance Action */}
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "Need Guidance" } }));
              }}
              className="w-full sm:w-auto bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-sm md:text-base px-8 py-4 rounded-md shadow-lg transition-all flex items-center justify-center gap-2 h-12 md:h-14 cursor-pointer"
            >
              <WhatsAppIcon className="w-5 h-5 fill-white" />
              <span>Get Guidance on WhatsApp</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
