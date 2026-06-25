/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

interface InquiryPopupProps {
  isIntroActive: boolean;
}

interface LocalStoragePopupState {
  shownAt: number;
  dismissed: boolean;
}

export const InquiryPopup: React.FC<InquiryPopupProps> = ({ isIntroActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [goal, setGoal] = useState("Study in Germany");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Check storage and manage the 5-second delay after the intro has completed
  useEffect(() => {
    if (isIntroActive) return;

    // Check localStorage status
    const storedStateStr = localStorage.getItem("easy_german_popup_dismissed_state");
    if (storedStateStr) {
      try {
        const state: LocalStoragePopupState = JSON.parse(storedStateStr);
        const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
        const timeElapsed = Date.now() - state.shownAt;

        // If dismissed and less than 7 days have passed, DO NOT open the popup
        if (state.dismissed && timeElapsed < sevenDaysMs) {
          return;
        }
      } catch (e) {
        // Fallback for corrupt JSON
        localStorage.removeItem("easy_german_popup_dismissed_state");
      }
    }

    // Set 5-second timer to show the popup
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [isIntroActive]);

  // Handle dismissal (close, maybe later, click outside)
  const handleDismiss = () => {
    setIsOpen(false);
    
    // Write 7-day expiration state immediately to localStorage
    const state: LocalStoragePopupState = {
      shownAt: Date.now(),
      dismissed: true,
    };
    localStorage.setItem("easy_german_popup_dismissed_state", JSON.stringify(state));
  };

  // Submit hander
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !mobileNumber) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      // Save dismissed status immediately so it never shows again
      const state: LocalStoragePopupState = {
        shownAt: Date.now(),
        dismissed: true,
      };
      localStorage.setItem("easy_german_popup_dismissed_state", JSON.stringify(state));

      // Compose a pre-filled WhatsApp link
      const popupWhatsAppMsg = `Hello Easy German by Rajveer Sir,
I would like free counselling for German language learning.
Name: ${fullName.trim()}
Mobile Number: ${mobileNumber.trim()}
Goal: ${goal}
Please guide me about the right German course level and next batch details.
Thank you.`;
      
      // Auto open after a small delay
      setTimeout(() => {
        setIsOpen(false);
        window.open(`https://wa.me/919131688225?text=${encodeURIComponent(popupWhatsAppMsg)}`, "_blank");
      }, 2500);

    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/45 backdrop-blur-[4px]">
          {/* Overlay click dismiss */}
          <div className="absolute inset-0" onClick={handleDismiss} />

          {/* Popup Modal Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md bg-white/95 backdrop-blur-[14px] border border-brand-border/60 rounded-2xl p-6 md:p-8 shadow-2xl z-10 text-left overflow-hidden"
          >
            {/* Elegant Top gold/red bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#A61D24] to-[#D4AF37]" />

            {/* Close Button X */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-brand-charcoal hover:bg-gray-100 transition-all focus:outline-none"
              aria-label="Close popup modal"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              /* Success Screen inside popup */
              <div className="text-center py-6 flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-4 shadow-sm">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-xl text-brand-charcoal mb-2">
                  Inquiry Initiated!
                </h4>
                <p className="text-xs text-gray-600 font-sans leading-relaxed max-w-xs text-center mb-2">
                  Your enquiry details are ready in WhatsApp. Please tap <strong>Send</strong> there to complete your enquiry.
                </p>
                <div className="mt-4 w-6 h-6 border-2 border-[#A61D24] border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              /* Active Form */
              <div>
                <span className="text-[9px] font-sans font-bold tracking-widest text-[#A61D24] uppercase mb-1 block">
                  FREE CAREER GUIDANCE
                </span>
                <h3 className="font-display font-extrabold text-xl md:text-2xl text-brand-charcoal mb-2 leading-tight">
                  Planning to Learn German?
                </h3>
                <p className="text-xs text-gray-500 font-sans mb-5 leading-relaxed">
                  Get structural guidance on the right German level (A1-B2) for your specific Germany goals (Study, Ausbildung, or Jobs).
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your Full Name *"
                      className="w-full bg-[#FDFCF9] border border-brand-border/60 focus:border-brand-red focus:outline-none rounded-lg px-3.5 py-2.5 text-xs text-brand-charcoal font-sans transition-all"
                    />
                  </div>

                  {/* Mobile Number field */}
                  <div>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="Your Mobile Number *"
                      className="w-full bg-[#FDFCF9] border border-brand-border/60 focus:border-brand-red focus:outline-none rounded-lg px-3.5 py-2.5 text-xs text-brand-charcoal font-sans transition-all"
                    />
                  </div>

                  {/* Goal Dropdown select */}
                  <div>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-brand-border/60 focus:border-brand-red focus:outline-none rounded-lg px-3 py-2.5 text-xs text-brand-charcoal font-sans transition-all cursor-pointer"
                    >
                      <option value="Study in Germany">Goal: Study in Germany</option>
                      <option value="Ausbildung">Goal: Ausbildung Program</option>
                      <option value="Job in Germany">Goal: Job in Germany</option>
                      <option value="German Language Learning">Goal: General Learning</option>
                      <option value="Other">Goal: Other Opportunities</option>
                    </select>
                  </div>

                  {/* Primary Counselling Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-xs py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5 h-11 cursor-pointer"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <span>Get Free Counselling</span>
                    )}
                  </button>

                  {/* Secondary WhatsApp Button */}
                  <a
                    href={INSTITUTE_DETAILS.whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDismiss}
                    className="w-full bg-brand-charcoal hover:bg-[#A61D24] text-white font-semibold text-xs py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-1.5 h-11"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  {/* Maybe Later & Footnote */}
                  <div className="flex flex-col items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleDismiss}
                      className="text-[10px] text-gray-400 hover:text-brand-charcoal underline focus:outline-none cursor-pointer font-bold tracking-wider uppercase"
                    >
                      Maybe Later
                    </button>
                    <p className="text-[9px] text-gray-400 text-center leading-snug">
                      We will contact you only regarding your German language enquiry. No spam.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
