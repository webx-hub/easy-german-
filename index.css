/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MessageSquare, Play, Quote, X } from "lucide-react";
import { REVIEWS_DATA, INSTITUTE_DETAILS } from "../data";

export const Reviews: React.FC = () => {
  const [isPlayingTestimonial, setIsPlayingTestimonial] = useState(false);

  return (
    <section
      id="student-reviews"
      className="py-20 md:py-32 bg-[#F7F5F0] border-t border-brand-border/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#A61D24] uppercase">
            TESTIMONIALS
          </span>
          <h2 className="font-display font-extrabold text-[30px] md:text-[40px] tracking-tight text-brand-charcoal mt-2">
            Student experiences.
          </h2>
          <p className="text-sm md:text-base text-gray-500 font-sans mt-3 max-w-xl">
            Real stories of our students who successfully cleared Goethe-Institut exams, secured university admissions, and registered for Ausbildung in Germany.
          </p>
        </div>

        {/* REVIEWS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((review, index) => (
            <div
              key={review.id}
              className="bg-white rounded-xl p-6 md:p-8 border border-brand-border/40 shadow-sm flex flex-col justify-between text-left relative overflow-hidden hover:shadow-md transition-all duration-300"
            >
              {/* Subtle top decoration */}
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#D4AF37]/30 group-hover:bg-[#A61D24]" />

              {/* Quote Mark Decoration */}
              <div className="absolute right-6 top-6 text-brand-gold/10 pointer-events-none">
                <Quote className="w-12 h-12 fill-current" />
              </div>

              <div>
                {/* Level badge */}
                <span className="inline-block text-[10px] md:text-xs font-sans font-bold tracking-wider text-[#A61D24] uppercase bg-[#A61D24]/5 px-2.5 py-0.5 rounded-sm mb-4">
                  {review.level}
                </span>

                {/* Review Text */}
                <p className="text-sm md:text-base text-gray-600 font-sans italic leading-relaxed mb-6">
                  &ldquo;{review.reviewText}&rdquo;
                </p>
              </div>

              <div className="border-t border-gray-100 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-auto">
                {/* User Info */}
                <div>
                  <h4 className="font-display font-bold text-brand-charcoal text-sm md:text-base leading-none">
                    {review.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-1 font-sans">
                    Easy German Alumnus
                  </p>
                </div>

                {/* Optional Video Testimonial Placeholder on First Review card */}
                {index === 0 && (
                  <button
                    onClick={() => setIsPlayingTestimonial(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-emerald-700 hover:text-brand-red transition-colors self-start sm:self-auto cursor-pointer"
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <Play className="w-3 h-3 fill-emerald-700" />
                    </div>
                    <span>Watch Video</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicator Footer block */}
        <div className="mt-12 text-center">
          <p className="text-xs md:text-sm text-gray-500 font-sans">
            Want to speak with some of our past students who have relocated to Germany?{" "}
            <a
              href={INSTITUTE_DETAILS.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-red hover:underline font-bold"
            >
              Connect with us on WhatsApp
            </a>{" "}
            and we will share more reference reviews.
          </p>
        </div>

      </div>

      {/* REVIEWS VIDEO MODAL IF PLAYING */}
      {isPlayingTestimonial && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-[12px] flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={() => setIsPlayingTestimonial(false)} />
          
          <div className="relative w-full max-w-2xl bg-brand-charcoal rounded-2xl overflow-hidden border border-white/10 z-10 shadow-2xl">
            {/* Header / Close controls */}
            <div className="flex justify-between items-center p-4 border-b border-white/5 bg-[#0F0F0F]">
              <span className="text-xs md:text-sm font-display font-bold text-gray-400 tracking-wide uppercase">
                Student Testimonial Video
              </span>
              <button
                onClick={() => setIsPlayingTestimonial(false)}
                className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video container */}
            <div className="relative aspect-video bg-black">
              {/* Using working video ID */}
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/AHTcZG7p79o?autoplay=1"
                title="Student Video Review"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Footer help CTA */}
            <div className="p-4 flex items-center justify-between gap-4 bg-[#0F0F0F]">
              <p className="text-xs text-gray-400 text-left">
                Genuine feedback from Goethe exam batch students.
              </p>
              <button
                onClick={() => setIsPlayingTestimonial(false)}
                className="bg-white hover:bg-brand-gold text-brand-charcoal font-semibold text-xs py-1.5 px-4 rounded transition-colors"
              >
                Close Player
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
