/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Youtube, Instagram, ArrowRight, ExternalLink } from "lucide-react";
import { INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

// Custom premium Instagram SVG
const CustomInstagramIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
};

export const SocialLinks: React.FC = () => {
  const a2WhatsAppMsg = "Hello! I watched your A2 Youtube series and want to join the complete structured German A2 batch program. Please let me know the starting date and fee.";
  const a2WhatsAppUrl = `https://wa.me/919131688225?text=${encodeURIComponent(a2WhatsAppMsg)}`;

  return (
    <div className="bg-[#FDFCF9]">
      
      {/* 1. FREE GERMAN A2 SERIES PLAYLIST SECTION */}
      <section
        id="free-a2-series"
        className="py-20 md:py-32 bg-white border-t border-brand-border/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#A61D24] uppercase mb-3">
                FREE LEARNING SERIES
              </span>
              <h2 className="font-display font-extrabold text-[32px] md:text-[40px] leading-tight tracking-tight text-brand-charcoal mb-5">
                Free German A2 Series
              </h2>
              
              <p className="text-sm md:text-base text-gray-600 leading-relaxed font-sans mb-6">
                A structured, free learning series for students who want to understand key A2 concepts, revise critical German grammar rules, and improve their general language skills at their own pace. Created with simplicity and practical explanations by Rajveer Sir.
              </p>

              {/* Action Buttons */}
              <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href={INSTITUTE_DETAILS.freePlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-xs md:text-sm py-3.5 px-6 rounded-md shadow-md transition-all flex items-center justify-center gap-2 h-12"
                >
                  <Youtube className="w-4 h-4 fill-white text-white" />
                  <span>Watch Full A2 Playlist</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Conversion box for premium batch */}
              <div className="bg-[#FDFCF9] border border-brand-border/60 rounded-xl p-6 text-left w-full">
                <h4 className="font-display font-bold text-sm md:text-base text-brand-charcoal mb-2">
                  Ready for complete structured training?
                </h4>
                <p className="text-xs md:text-sm text-gray-500 font-sans mb-4 leading-relaxed">
                  For professional level completion certificates, daily speaking mock sessions, homework reviews, and personal examination guidance, join the complete structured A2 programme.
                </p>
                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "A2" } }));
                  }}
                  className="w-full bg-brand-charcoal hover:bg-brand-red text-white font-semibold text-xs py-3 rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Enquire for A2 Batch on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Right Video Embed Column */}
            <div className="lg:col-span-6 w-full">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-brand-border/60 bg-brand-charcoal">
                {/* Embed YouTube playlist with specific starting video */}
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/AHTcZG7p79o?list=PL8h9_rQ0QruaMOUls7hrDcc-6-Es__t7V"
                  title="Easy German A2 Series Playlist"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <p className="text-center text-[11px] md:text-xs text-gray-400 font-sans mt-3 italic">
                Official YouTube Playlist Embed · Free Access with 20+ Detailed Grammar Videos
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 2. YOUTUBE AND INSTAGRAM BLOCKS SECTION */}
      <section
        className="py-20 md:py-32 bg-brand-charcoal bg-grain-dark text-[#FDFCF9] border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Heading */}
          <div className="text-center mb-16 md:mb-24">
            <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
              LEARN BEYOND THE CLASSROOM
            </span>
            <h2 className="font-display font-extrabold text-[30px] md:text-[40px] tracking-tight text-white mt-2">
              Continue learning outside the classroom.
            </h2>
            <p className="text-xs md:text-sm text-gray-400 mt-2 max-w-xl mx-auto">
              Access free lessons, daily tips, and informative guidance on our official social handles with over thousands of German language aspirants.
            </p>
          </div>

          {/* Social Blocks Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* YouTube Block */}
            <div className="flex flex-col items-start text-left bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 relative group overflow-hidden">
              {/* Highlight background light glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#A61D24]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-12 h-12 rounded-lg bg-[#A61D24]/10 flex items-center justify-center text-[#A61D24] mb-6">
                <Youtube className="w-6 h-6 fill-[#A61D24]" />
              </div>

              <h3 className="font-display font-extrabold text-xl md:text-2xl text-white mb-3">
                Learn German on YouTube
              </h3>
              
              <p className="text-sm text-gray-300 font-sans mb-8 leading-relaxed flex-grow">
                Watch free high-quality German lessons, live demo sessions, full grammar breakdowns, correct German speaking pronunciation practice, and comprehensive examination structures explained step-by-step.
              </p>

              <a
                href={INSTITUTE_DETAILS.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto mt-auto inline-flex items-center justify-center gap-2 bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-xs md:text-sm py-3 px-6 rounded-md shadow-md transition-all"
              >
                <span>Visit Official YouTube Channel</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Instagram Block */}
            <div className="flex flex-col items-start text-left bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 relative group overflow-hidden">
              {/* Highlight background light glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-12 h-12 rounded-lg bg-pink-500/10 flex items-center justify-center text-pink-400 mb-6">
                <CustomInstagramIcon className="w-6 h-6" />
              </div>

              <h3 className="font-display font-extrabold text-xl md:text-2xl text-white mb-3">
                Follow Easy German on Instagram
              </h3>
              
              <p className="text-sm text-gray-300 font-sans mb-8 leading-relaxed flex-grow">
                Get quick German vocabulary reels, short grammar tips, student updates, success stories, visual study guides, and engaging daily quizzes directly inside your Instagram feed.
              </p>

              <a
                href={INSTITUTE_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto mt-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 font-semibold text-xs md:text-sm py-3 px-6 rounded-md transition-all"
              >
                <span>Follow on Instagram</span>
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
