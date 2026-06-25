/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface CinematicIntroProps {
  onComplete: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if user has already seen the intro in this session
    const hasSeenIntro = sessionStorage.getItem("easy_german_intro_seen");
    if (hasSeenIntro === "true") {
      onComplete();
      return;
    }

    // Step 0: "GERMAN LANGUAGE INSTITUTE" (starts at 0.3s)
    const timer1 = setTimeout(() => setStep(1), 700);
    // Step 1: "EASY GERMAN" + "By Rajveer Sir" (starts at 1.4s)
    const timer2 = setTimeout(() => setStep(2), 1400);
    // Step 2: "A1 to B2 German Language Training" (starts at 2.1s)
    const timer3 = setTimeout(() => setStep(3), 2100);
    // Step 3: "Your Journey to Germany Starts Here." (starts at 2.8s)
    const timer4 = setTimeout(() => setStep(4), 2800);
    // Step 4: Start Fade-Out of the whole screen (starts at 3.5s)
    const timer5 = setTimeout(() => setIsVisible(false), 3500);
    // Step 5: Complete the transition and callback (starts at 3.9s)
    const timer6 = setTimeout(() => {
      sessionStorage.setItem("easy_german_intro_seen", "true");
      onComplete();
    }, 3900);

    // Smoothly increment loading progress from 0 to 100 over 3400ms
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 34);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  // If the intro has been skipped, don't render anything
  if (sessionStorage.getItem("easy_german_intro_seen") === "true") {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="cinematic-intro-screen"
          className="fixed inset-0 z-50 bg-[#0F0F0F] bg-grain-dark text-[#FDFCF9] flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {/* Subtle German red accent line in the very center-left edge */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-[#A61D24]/40 blur-[0.5px]" />

          {/* Top layout decoration - Minimalist header */}
          <div className="flex justify-between items-center text-[10px] tracking-widest text-gray-500 font-sans font-bold uppercase">
            <span>DEUTSCHLAND</span>
            <span>ESTD 2026</span>
          </div>

          {/* Main Cinematic Text Content */}
          <div className="flex-1 flex flex-col justify-center items-center text-center max-w-3xl mx-auto z-10">
            {/* Step 1: GERMAN LANGUAGE INSTITUTE */}
            {step >= 1 && (
              <motion.span
                id="intro-text-1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-gray-400 uppercase mb-4"
              >
                German Language Institute
              </motion.span>
            )}

            {/* Step 2: EASY GERMAN + By Rajveer Sir */}
            {step >= 2 && (
              <div className="flex flex-col items-center mb-6">
                <motion.h1
                  id="intro-text-2"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-black tracking-tight text-5xl md:text-7xl uppercase"
                >
                  <span className="text-white">EASY </span>
                  <span className="text-[#A61D24]">GERMAN</span>
                </motion.h1>
                <motion.p
                  id="intro-text-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="text-sm md:text-lg font-display font-semibold tracking-wider text-[#D4AF37] mt-1"
                >
                  By Rajveer Sir
                </motion.p>
              </div>
            )}

            {/* Muted German-red accent line */}
            {step >= 3 && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ duration: 0.5 }}
                className="h-[2px] bg-[#A61D24] mb-6"
              />
            )}

            {/* Step 3: A1 to B2 German Language Training */}
            {step >= 3 && (
              <motion.p
                id="intro-text-4"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xs md:text-base font-sans tracking-wide text-gray-300 uppercase mb-6"
              >
                A1 to B2 German Language Training
              </motion.p>
            )}

            {/* Step 4: Your Journey to Germany Starts Here */}
            {step >= 4 && (
              <motion.p
                id="intro-text-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="text-sm md:text-lg font-display italic tracking-wide text-[#D4AF37] font-medium"
              >
                &ldquo;Your Journey to Germany Starts Here.&rdquo;
              </motion.p>
            )}
          </div>

          {/* Faint German city architecture / Berlin silhouette in background */}
          <div className="absolute bottom-0 left-0 right-0 h-40 opacity-5 pointer-events-none z-0">
            <svg
              className="w-full h-full"
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 120 V80 H30 V90 H50 V60 H70 V90 H100 V100 H120 V40 H130 V100 H150 V80 H180 V100 H190 V10 H195 V100 H210 V110 H220 V85 H245 V75 H255 V85 H280 V110 H290 V70 H310 V100 H320 V90 H350 V110 H360 V80 H380 V95 H400 V70 H430 V110 H450 V20 H455 V110 H480 V100 H490 V110 H520 V100 H550 V85 H555 L565 60 L575 85 H580 V110 H600 V50 H610 V30 H615 V30 H620 V50 H630 V110 H650 V100 H670 V110 H700 V95 H720 V110 H750 V80 H770 V90 H790 V60 H810 V90 H840 V100 H860 V40 H870 V100 H890 V80 H920 V100 H930 V10 H935 V100 H950 V110 H960 V85 H985 V75 H995 V85 H1020 V110 H1030 V70 H1050 V100 H1060 V90 H1090 V110 H1100 V80 H1120 V95 H1140 V70 H1170 V110 H1200 V120 Z"
                fill="currentColor"
              />
              {/* Abstract Brandenburg Gate Silhouette */}
              <path
                d="M520 120 V80 H525 V78 H575 V80 H580 V120 M532 120 V90 H538 V120 M544 120 V90 H550 V120 M556 120 V90 H562 V120 M568 120 V90 H574 V120 M545 78 V68 H555 V78"
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>
          </div>

          {/* Elegant Progress/Loading Bar */}
          <div className="w-full max-w-xs md:max-w-sm mx-auto mb-6 z-10 px-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
                LOADING EXPERIENCE...
              </span>
              <span className="text-[10px] font-mono font-bold text-[#D4AF37]">
                {progress}%
              </span>
            </div>
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#A61D24] to-[#D4AF37] transition-all duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom layout decoration */}
          <div className="flex justify-between items-center text-[10px] tracking-widest text-gray-500 font-sans uppercase">
            <span>STUDY · AUSBILDUNG · WORK</span>
            <span>MÜNCHEN · BERLIN · FRANKFURT</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
