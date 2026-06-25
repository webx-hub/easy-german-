/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Play } from "lucide-react";
import { HeaderLogo } from "./OfficialLogo";
import { INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

export const Hero: React.FC = () => {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] md:min-h-screen flex items-center justify-center bg-brand-charcoal text-[#FDFCF9] overflow-hidden pt-20"
    >
      {/* Background Image of Germany (Brandenburg Gate dusk) with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=1920&q=80"
          alt="Brandenburg Gate Germany"
          className="w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
        />
        {/* Deep radial gradient to blend the edges into pure charcoal */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal via-brand-charcoal/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F11] via-transparent to-[#0F0F11]/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT SIDE: Brand Pitch */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Small uppercase label with tracking */}
            <span className="inline-block text-xs md:text-sm font-sans font-bold tracking-[0.2em] text-[#D4AF37] uppercase mb-4">
              GERMAN LANGUAGE TRAINING · A1 TO B2
            </span>

            {/* Main Headline */}
            <h2 className="font-display font-extrabold text-[38px] sm:text-[48px] md:text-[56px] leading-[1.1] tracking-tight text-white mb-6">
              Learn German with <br className="hidden md:inline" />
              <span className="text-[#FDFCF9]">clarity, structure</span> <br />
              and <span className="text-[#A61D24]">real guidance</span>.
            </h2>

            {/* Supportive text description */}
            <p className="text-base md:text-lg text-gray-300 font-sans max-w-xl mb-8 leading-relaxed">
              German language classes for students preparing for study, Ausbildung, work, and other global opportunities in Germany. Learn from the best-structured level systems from Day 1.
            </p>

            {/* CTAs */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "Need Guidance" } }));
                }}
                className="w-full sm:w-auto bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-sm md:text-base px-8 py-4 rounded-md shadow-lg transition-all flex items-center justify-center gap-2 h-12 md:h-14 cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5 fill-white" />
                <span>Enquire on WhatsApp</span>
              </button>

              <button
                onClick={() => handleScrollToSection("free-a2-series")}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-sm md:text-base px-8 py-4 rounded-md transition-all flex items-center justify-center gap-2 h-12 md:h-14 cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                <span>Watch Free A2 Series</span>
              </button>
            </div>

            {/* Trust and high-level markers */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 pt-6 border-t border-white/10 w-full text-xs md:text-sm font-sans font-medium text-gray-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#A61D24]" />
                <span>A1–B2 Levels</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FFCC00]" />
                <span>2 Months per Level</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Monday–Friday Classes</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Premium Dark Glass Programme Panel */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[420px] bg-brand-charcoal/60 backdrop-blur-[16px] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden group">
              {/* Subtle German gold accent bar on top */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#A61D24] to-[#D4AF37]" />
              
              <div className="text-left">
                <span className="text-[10px] font-sans font-bold tracking-widest text-[#D4AF37] uppercase">
                  PROGRAMME OVERVIEW
                </span>
                <h3 className="font-display font-extrabold text-2xl text-white mt-1 mb-5">
                  German Language Course
                </h3>

                {/* Info List */}
                <ul className="space-y-4 mb-6">
                  <li className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-gray-400">Active Levels</span>
                    <span className="font-semibold text-white">A1, A2, B1, B2</span>
                  </li>
                  <li className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-gray-400">Duration</span>
                    <span className="font-semibold text-white">2 Months per level</span>
                  </li>
                  <li className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                    <span className="text-gray-400">Schedule</span>
                    <span className="font-semibold text-[#D4AF37]">Monday to Friday</span>
                  </li>
                  <li className="flex justify-between items-center text-sm pb-1">
                    <span className="text-gray-400">Counselling</span>
                    <span className="font-semibold text-emerald-400">Free Career Guidance</span>
                  </li>
                </ul>

                {/* Fee block */}
                <div className="bg-white/5 rounded-lg p-4 md:p-5 border border-white/10 mb-6">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-xs text-gray-400 font-medium">SPECIAL CURRENT FEE</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400 line-through">
                        ₹{INSTITUTE_DETAILS.regularFee.toLocaleString("en-IN")}
                      </span>
                      <span className="text-lg font-bold text-white">
                        ₹{INSTITUTE_DETAILS.currentFee.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-emerald-400 font-bold tracking-wider uppercase">
                      OFFER ACTIVE
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                      Save ₹{INSTITUTE_DETAILS.discount.toLocaleString("en-IN")} / level
                    </span>
                  </div>
                </div>

                {/* WhatsApp Enquiry Button */}
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "Need Guidance" } }));
                  }}
                  className="w-full bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-sm py-3.5 px-4 rounded-md shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Enquire for Batches</span>
                </button>

                {/* Muted footnote */}
                <p className="text-[10px] text-gray-400 text-center mt-3">
                  Current fee includes a ₹{INSTITUTE_DETAILS.discount.toLocaleString("en-IN")} reduction per level.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
