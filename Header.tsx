/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { COURSES_DATA, INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

export const Courses: React.FC = () => {
  return (
    <section
      id="courses"
      className="py-20 md:py-32 bg-[#FDFCF9] bg-grain border-t border-brand-border/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#A61D24] uppercase">
            PROGRAMMES
          </span>
          <h2 className="font-display font-extrabold text-[30px] md:text-[40px] tracking-tight text-brand-charcoal mt-2 max-w-2xl">
            Programmes designed around your goals and German level.
          </h2>
          <p className="text-sm md:text-base text-gray-500 font-sans mt-3 max-w-xl">
            Every level is structured into a intensive 2-month program from Monday to Friday, following official European guidelines (CEFR).
          </p>
        </div>

        {/* EDITORIAL PROGRAMME ROWS */}
        <div className="border-b border-brand-border/60">
          {COURSES_DATA.map((course) => {
            // Formatted prefilled text for WhatsApp message
            const whatsAppMsg = `Hello Easy German! I am interested in the German ${course.level} (${course.title}) Level course. Please share class timings and admission details.`;
            const whatsAppUrl = `https://wa.me/919131688225?text=${encodeURIComponent(whatsAppMsg)}`;

            return (
              <div
                key={course.id}
                id={`course-${course.id}`}
                className="group relative border-t border-brand-border/60 py-10 md:py-12 transition-all duration-300 hover:bg-white/50 px-4 md:px-6"
              >
                {/* Accent red vertical line on hover (editorial look) */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand-red scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Col 1: Giant Level + Course Title (Col span 4) */}
                  <div className="lg:col-span-4 flex items-start gap-4">
                    {/* Giant muted level identifier */}
                    <span className="text-5xl md:text-6xl font-display font-black tracking-tighter text-brand-gold/30 group-hover:text-brand-red/40 transition-colors shrink-0 leading-none">
                      {course.level}
                    </span>
                    <div>
                      <h3 className="text-xl md:text-2xl font-display font-black tracking-tight text-brand-charcoal">
                        {course.title}
                      </h3>
                      <p className="text-xs font-sans font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                        LEVEL {course.level} PROGRAMME
                      </p>
                    </div>
                  </div>

                  {/* Col 2: Description and Course Content (Col span 5) */}
                  <div className="lg:col-span-5 flex flex-col items-start text-left">
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed font-sans mb-4">
                      {course.description}
                    </p>
                    
                    {/* Topic Bullets */}
                    <div className="w-full">
                      <p className="text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                        Core Learning Modules
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                        {course.topics.map((topic, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-xs md:text-sm text-gray-500 font-sans"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Col 3: Fee & Schedule Details (Col span 3) */}
                  <div className="lg:col-span-3 flex flex-col lg:items-end text-left lg:text-right justify-between h-full gap-6">
                    <div>
                      {/* Meta Pills */}
                      <div className="flex flex-wrap lg:justify-end gap-2 mb-2">
                        <span className="text-[11px] font-sans font-bold tracking-wider bg-brand-charcoal text-white px-2 py-0.5 rounded-sm">
                          2 MONTHS
                        </span>
                        <span className="text-[11px] font-sans font-bold tracking-wider bg-[#A61D24]/10 text-[#A61D24] px-2 py-0.5 rounded-sm">
                          MON - FRI
                        </span>
                      </div>

                      {/* Fees */}
                      <div className="flex items-baseline lg:justify-end gap-2">
                        <span className="text-[11px] text-gray-400 line-through">
                          ₹{course.regularFee.toLocaleString("en-IN")}
                        </span>
                        <span className="text-lg md:text-xl font-bold text-brand-charcoal font-display">
                          ₹{course.currentFee.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">/ level</span>
                      </div>
                      <p className="text-[10px] text-emerald-600 font-bold tracking-wider mt-0.5">
                        ₹{INSTITUTE_DETAILS.discount.toLocaleString("en-IN")} SAVINGS ACTIVE
                      </p>
                    </div>

                    {/* WhatsApp CTA */}
                    <button
                      onClick={() => {
                        window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: course.level } }));
                      }}
                      className="w-full sm:w-auto bg-transparent hover:bg-brand-charcoal text-brand-charcoal hover:text-white border border-brand-charcoal/30 hover:border-brand-charcoal font-semibold text-xs py-2.5 px-4 rounded transition-all duration-300 flex items-center justify-center gap-1.5 self-start lg:self-end cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Enquire for {course.level}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Global Level Offer Footer Bar */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between p-6 bg-brand-charcoal text-white rounded-lg border border-white/5 shadow-md">
          <div className="text-left mb-4 md:mb-0">
            <span className="text-[10px] font-sans font-bold tracking-widest text-[#D4AF37] uppercase">
              INSTITUTE LEVEL OFFER
            </span>
            <h4 className="font-display font-bold text-lg md:text-xl text-white mt-0.5">
              Get an instant ₹{INSTITUTE_DETAILS.discount.toLocaleString("en-IN")} discount per level program.
            </h4>
            <p className="text-xs text-gray-400 font-sans mt-1">
              Classes are conducted Monday to Friday with structured Goethe Exam and Speaking prep.
            </p>
          </div>
          <button
            onClick={() => {
              window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "Need Guidance" } }));
            }}
            className="w-full md:w-auto bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-sm px-6 py-3 rounded-md transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 fill-white" />
            <span>Enquire on WhatsApp</span>
          </button>
        </div>

      </div>
    </section>
  );
};
