/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { CinematicIntro } from "./components/CinematicIntro";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Courses } from "./components/Courses";
import { About } from "./components/About";
import { SocialLinks } from "./components/SocialLinks";
import { Videos } from "./components/Videos";
import { Reviews } from "./components/Reviews";
import { ContactMap } from "./components/ContactMap";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { InquiryPopup } from "./components/InquiryPopup";
import { EnquiryModal } from "./components/EnquiryModal";
import { FullCircularBadge } from "./components/OfficialLogo";

export default function App() {
  const [isIntroActive, setIsIntroActive] = useState(true);

  // Check if session storage indicates we can skip the intro right away
  useEffect(() => {
    const hasSeenIntro = sessionStorage.getItem("easy_german_intro_seen");
    if (hasSeenIntro === "true") {
      setIsIntroActive(false);
    }
  }, []);

  const handleIntroComplete = () => {
    setIsIntroActive(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFCF9] text-brand-charcoal selection:bg-brand-red selection:text-white">
      {/* 1. CINEMATIC INTRO SCREEN (Plays only once per session) */}
      <CinematicIntro onComplete={handleIntroComplete} />

      {/* 2. MAIN WEBSITE CONTENT (Reveals smoothly once intro completes) */}
      {!isIntroActive && (
        <div id="website-root-container" className="animate-fade-in">
          {/* Sticky responsive navigation header */}
          <Header />

          <main>
            {/* Cinematic Hero visual stage */}
            <Hero />

            {/* Editorial Course offerings row list */}
            <Courses />

            {/* Structured biographical & philosophy about us */}
            <About />

            {/* Spectacular Branding Segment featuring our pixel-perfect replication of the Circular Badge Logo */}
            <section className="py-16 bg-[#F7F5F0] border-t border-brand-border/40">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                  <span className="text-xs font-sans font-bold tracking-[0.25em] text-[#A61D24] uppercase">
                    OUR OFFICIAL EMBLEM
                  </span>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-brand-charcoal mt-1">
                    Easy German Circular Badge
                  </h3>
                  <p className="text-xs md:text-sm text-gray-500 font-sans mt-2 max-w-md mx-auto">
                    A responsive high-fidelity representation of the official circular logo designed to render perfectly on any high-resolution screen.
                  </p>
                </div>
                
                {/* Embedded Full Badge */}
                <div className="flex justify-center">
                  <FullCircularBadge className="shadow-lg hover:shadow-2xl transition-all duration-500" />
                </div>
              </div>
            </section>

            {/* Playlist embed & Social block segments */}
            <SocialLinks />

            {/* Video classes demo player */}
            <Videos />

            {/* Student testimonials experiences */}
            <Reviews />

            {/* Inquiry counseling workspace & Google maps */}
            <ContactMap />
          </main>

          {/* Minimal premium footer */}
          <Footer />

          {/* Circular float WhatsApp action */}
          <FloatingWhatsApp />

          {/* 5-second deferred promotional & career counselling popup */}
          <InquiryPopup isIntroActive={isIntroActive} />

          {/* Premium custom Course Enquiry modal form flow */}
          <EnquiryModal />
        </div>
      )}
    </div>
  );
}
