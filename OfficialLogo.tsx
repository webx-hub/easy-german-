/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Youtube, Instagram } from "lucide-react";
import { HeaderLogo } from "./OfficialLogo";
import { INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

const GENERAL_WHATSAPP_MSG = `Hello Easy German by Rajveer Sir,
I would like to know more about your German language courses from A1 to B2.
Please share course details, batch timings, fees and admission guidance.
Thank you.`;

const GENERAL_WHATSAPP_LINK = `https://wa.me/919131688225?text=${encodeURIComponent(GENERAL_WHATSAPP_MSG)}`;

export const Footer: React.FC = () => {
  const footerLinks = [
    { id: "courses", label: "Courses" },
    { id: "about-us", label: "About Us" },
    { id: "free-a2-series", label: "Free A2 Series" },
    { id: "videos", label: "Videos" },
    { id: "contact", label: "Contact" },
  ];

  const handleLinkClick = (id: string) => {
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
    <footer className="bg-[#0F0F0F] text-[#FDFCF9] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center border-b border-white/5 pb-12 mb-8 text-center md:text-left">
          
          {/* Logo & Info column (span 5) */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start gap-4">
            <HeaderLogo showSubtitle={true} className="brightness-110 grayscale" />
            <p className="text-xs text-gray-400 font-sans mt-2 max-w-sm">
              Premium German Language Institute offering structured, level-wise training (A1 to B2) for students targeting study, Ausbildung, and careers in Germany.
            </p>
          </div>

          {/* Navigation Links column (span 4) */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-3">
            <h4 className="text-xs font-sans font-bold tracking-widest text-[#D4AF37] uppercase mb-1">
              EXPLORE BATCHES
            </h4>
            <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
              {footerLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-xs md:text-sm text-gray-400 hover:text-white font-sans transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social Icons & Official Contact column (span 3) */}
          <div className="md:col-span-3 flex flex-col items-center md:items-end gap-3 text-center md:text-right">
            <h4 className="text-xs font-sans font-bold tracking-widest text-[#D4AF37] uppercase mb-1">
              OFFICIAL CONNECT
            </h4>
            
            {/* Plain Text WhatsApp phone details */}
            <p className="text-xs text-gray-400 font-sans">
              WhatsApp: <span className="font-mono text-emerald-400">9131688225</span>
            </p>

            {/* Icon Rows */}
            <div className="flex gap-4 items-center">
              {/* YouTube */}
              <a
                href={INSTITUTE_DETAILS.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#A61D24] text-gray-400 hover:text-white flex items-center justify-center transition-all"
                aria-label="Visit YouTube Channel"
              >
                <Youtube className="w-4 h-4 fill-current" />
              </a>

              {/* Instagram */}
              <a
                href={INSTITUTE_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-pink-600 text-gray-400 hover:text-white flex items-center justify-center transition-all"
                aria-label="Follow Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* WhatsApp */}
              <a
                href={GENERAL_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-emerald-600 text-gray-400 hover:text-white flex items-center justify-center transition-all"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-sans text-center sm:text-left gap-4">
          <p>© 2026 Easy German by Rajveer Sir. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="text-[10px] tracking-wider uppercase font-bold text-gray-600">
              Your Journey to Germany Starts Here.
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
