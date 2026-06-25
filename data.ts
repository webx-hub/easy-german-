/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Mic, BookOpen, Headphones, Award } from "lucide-react";

// Reliable Unsplash URL representing a highly professional portrait of Rajveer Sir
// (Indian male, glasses, neat beard, smart business attire)
const RAJVEER_SIR_PORTRAIT_URL = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=80";

// GERMAN FLAG SPEECH BUBBLE COMPONENT
export const GermanFlagSpeechBubble: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`relative ${className} flex flex-col overflow-hidden rounded-full border border-gray-100 shadow-sm`}>
      {/* Black Stripe */}
      <div className="h-1/3 w-full bg-black" />
      {/* Red Stripe */}
      <div className="h-1/3 w-full bg-[#A61D24]" />
      {/* Gold Stripe */}
      <div className="h-1/3 w-full bg-[#FFCC00]" />
    </div>
  );
};

interface LogoProps {
  className?: string;
  showSubtitle?: boolean;
}

// 1. COMPACT LOGO FOR HEADER & NAVIGATION
export const HeaderLogo: React.FC<LogoProps> = ({ className = "", showSubtitle = true }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Speech bubble German flag */}
      <div className="relative flex items-center justify-center">
        <GermanFlagSpeechBubble className="w-9 h-9" />
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-white rotate-45 border-r border-b border-gray-200" />
      </div>

      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <span className="font-display font-black tracking-tight text-brand-charcoal text-xl">
            EASY
          </span>
          <span className="font-display font-black tracking-tight text-brand-red text-xl">
            GERMAN
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[9px] font-sans font-bold tracking-widest text-gray-500 uppercase -mt-1">
            BY RAJVEER SIR
          </span>
        )}
      </div>
    </div>
  );
};

// 2. FULL DETAILED REPLICA CIRCULAR BADGE
// Renders the high-end circular badge exactly as uploaded
export const FullCircularBadge: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative bg-white rounded-full p-6 md:p-8 border border-brand-border/60 shadow-xl flex flex-col items-center justify-center max-w-[420px] mx-auto ${className}`}>
      <div className="grid grid-cols-12 w-full gap-4 items-center">
        {/* Left Side: Brand Text & Highlights */}
        <div className="col-span-6 flex flex-col items-start text-left z-10">
          {/* Flag speech bubble */}
          <div className="relative mb-3 flex items-center gap-2">
            <GermanFlagSpeechBubble className="w-11 h-11" />
            <div className="absolute -bottom-1 left-4 w-3 h-3 bg-white rotate-45 border-r border-b border-gray-100" />
          </div>

          {/* Easy German Typography */}
          <h1 className="font-display font-black leading-none tracking-tighter text-brand-charcoal text-4xl">
            EASY
          </h1>
          <h1 className="font-display font-black leading-none tracking-tighter text-brand-red text-4xl mb-1">
            GERMAN
          </h1>

          {/* Subtitle Line */}
          <div className="w-full h-[1px] bg-gray-200 my-1" />
          <p className="text-[8px] font-sans font-bold tracking-widest text-gray-500 uppercase leading-snug">
            GERMAN LANGUAGE INSTITUTE
          </p>
          <div className="w-full h-[1px] bg-gray-200 my-1" />

          {/* By Rajveer Sir Banner (Slanted custom badge) */}
          <div className="relative mt-2 bg-brand-charcoal text-white py-1 px-4 text-[10px] md:text-xs font-display font-extrabold tracking-wider uppercase rounded-sm skew-x-[-12deg] border-r-4 border-brand-gold">
            <span className="inline-block skew-x-[12deg]">BY RAJVEER SIR</span>
          </div>
        </div>

        {/* Right Side: Portrait of Rajveer Sir with German flag brush background */}
        <div className="col-span-6 relative flex justify-end">
          {/* German Flag Abstract Brush / Circle in background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFCC00] via-[#A61D24] to-black opacity-15 rounded-full scale-105" />
          
          {/* Diagonal flag brush-stroke replica */}
          <div className="absolute -right-2 top-10 w-24 h-4 bg-[#A61D24] rotate-[-25deg] blur-[2px] opacity-80" />
          <div className="absolute -right-4 top-14 w-28 h-5 bg-[#FFCC00] rotate-[-25deg] blur-[2px] opacity-80" />

          {/* Portrait Container */}
          <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white shadow-md z-10">
            <img
              src={RAJVEER_SIR_PORTRAIT_URL}
              alt="Rajveer Sir"
              className="w-full h-full object-cover object-top scale-110"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Footer Values - Circular Badge Style Grid */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 mt-6 pt-5 border-t border-gray-100 w-full text-left">
        {/* Value 1 */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand-charcoal flex items-center justify-center text-white shrink-0">
            <Mic className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              SPOKEN
            </p>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              GERMAN
            </p>
          </div>
        </div>

        {/* Value 2 */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand-red flex items-center justify-center text-white shrink-0">
            <BookOpen className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              GRAMMAR
            </p>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              MADE EASY
            </p>
          </div>
        </div>

        {/* Value 3 */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand-gold flex items-center justify-center text-white shrink-0">
            <Headphones className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              EXPERT
            </p>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              GUIDANCE
            </p>
          </div>
        </div>

        {/* Value 4 */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0">
            <Award className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              100% RESULT
            </p>
            <p className="text-[9px] font-sans font-black tracking-wider uppercase text-brand-charcoal leading-none">
              ORIENTED
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
