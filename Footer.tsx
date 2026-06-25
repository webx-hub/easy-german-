/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Send, MapPin, Navigation, Check, Loader2 } from "lucide-react";
import { INSTITUTE_DETAILS } from "../data";
import { WhatsAppIcon } from "./Header";

export const ContactMap: React.FC = () => {
  // Form State
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [level, setLevel] = useState("A1");
  const [purpose, setPurpose] = useState("Study in Germany");
  const [message, setMessage] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !mobileNumber || !emailAddress) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      const formattedWhatsAppText = `Hello Easy German by Rajveer Sir,
I am interested in German language classes.
Name: ${fullName.trim()}
Mobile Number: ${mobileNumber.trim()}
Email: ${emailAddress.trim()}
Preferred Level: ${level}
Purpose: ${purpose}
Message: ${message.trim() || "N/A"}
Please share guidance regarding the next batch, fees and admission process.
Thank you.`;

      const submissionWhatsAppUrl = `https://wa.me/919131688225?text=${encodeURIComponent(formattedWhatsAppText)}`;

      // Auto redirect after a delay
      setTimeout(() => {
        window.open(submissionWhatsAppUrl, "_blank");
      }, 2500);
    }, 1200);
  };

  const getWhatsAppLink = () => {
    const formattedWhatsAppText = `Hello Easy German by Rajveer Sir,
I am interested in German language classes.
Name: ${fullName.trim()}
Mobile Number: ${mobileNumber.trim()}
Email: ${emailAddress.trim()}
Preferred Level: ${level}
Purpose: ${purpose}
Message: ${message.trim() || "N/A"}
Please share guidance regarding the next batch, fees and admission process.
Thank you.`;

    return `https://wa.me/919131688225?text=${encodeURIComponent(formattedWhatsAppText)}`;
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-32 bg-white border-t border-brand-border/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: COUNSELLING INQUIRY FORM (Col span 7) */}
          <div className="lg:col-span-7 text-left">
            <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#A61D24] uppercase mb-3 block">
              ADMISSIONS & COUNSELLING
            </span>
            <h2 className="font-display font-extrabold text-[32px] md:text-[40px] leading-tight tracking-tight text-brand-charcoal mb-4">
              Start with a counselling session.
            </h2>
            <p className="text-sm md:text-base text-gray-500 font-sans mb-8 leading-relaxed">
              Tell us your current level and your goal for Germany. Get career guidance directly on WhatsApp or schedule a free online call with Rajveer Sir.
            </p>

            {isSubmitted ? (
              /* Submission Success Screen */
              <div className="bg-emerald-500/5 rounded-2xl p-8 border border-emerald-500/20 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-6 shadow-sm">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-2xl text-brand-charcoal mb-2">
                  Thank you, {fullName}!
                </h3>
                <p className="text-sm md:text-base text-gray-600 font-sans max-w-md mb-6 leading-relaxed">
                  Your enquiry details are ready in WhatsApp. Please tap <strong>Send</strong> there to complete your enquiry.
                </p>

                <div className="flex flex-col gap-3 w-full sm:w-auto">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-sm px-6 py-3.5 rounded-md shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-white" />
                    <span>Send Inquiry on WhatsApp</span>
                  </a>
                  
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFullName("");
                      setMobileNumber("");
                      setEmailAddress("");
                      setMessage("");
                    }}
                    className="text-xs text-gray-400 hover:text-[#A61D24] transition-colors underline cursor-pointer"
                  >
                    Fill another inquiry form
                  </button>
                </div>
              </div>
            ) : (
              /* Active Inquiry Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Aman Sharma"
                      className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-4 py-3 text-sm text-brand-charcoal font-sans transition-all"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-4 py-3 text-sm text-brand-charcoal font-sans transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="e.g. aman@example.com"
                      className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-4 py-3 text-sm text-brand-charcoal font-sans transition-all"
                    />
                  </div>

                  {/* Level Selection */}
                  <div>
                    <label className="block text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                      Select Level
                    </label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-4 py-3 text-sm text-brand-charcoal font-sans transition-all cursor-pointer"
                    >
                      <option value="A1">A1 — Foundation (Beginner)</option>
                      <option value="A2">A2 — Elementary</option>
                      <option value="B1">B1 — Intermediate</option>
                      <option value="B2">B2 — Upper Intermediate</option>
                      <option value="Not Sure Yet">Not Sure Yet</option>
                    </select>
                  </div>
                </div>

                {/* Purpose selection */}
                <div>
                  <label className="block text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                    Your Goal for Germany
                  </label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-4 py-3 text-sm text-brand-charcoal font-sans transition-all cursor-pointer"
                  >
                    <option value="Study in Germany">Study in Germany (Bachelors / Masters)</option>
                    <option value="Ausbildung">Ausbildung (Vocational Training Program)</option>
                    <option value="Job in Germany">Job Seekers / Work in Germany</option>
                    <option value="German Language Learning">General Language Enrichment</option>
                    <option value="Other">Other Opportunities</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="block text-xs font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-2">
                    Message / Current status
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your background or any specific queries you have..."
                    className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-4 py-3 text-sm text-brand-charcoal font-sans transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold py-4 px-6 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 h-12 md:h-14 disabled:opacity-75 cursor-pointer text-sm md:text-base"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Direct Instant WhatsApp Callout */}
            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-left">
                <span className="text-[10px] text-gray-400 font-bold tracking-wider uppercase">
                  DIRECT CONTACT ACTION
                </span>
                <p className="text-sm font-sans text-brand-charcoal font-semibold mt-0.5">
                  WhatsApp: <span className="font-mono text-brand-red">9131688225</span>
                </p>
              </div>

              <a
                href={INSTITUTE_DETAILS.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs md:text-sm py-3 px-6 rounded-md shadow-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 fill-white" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: LOCATION & GOOGLE MAPS EMBED (Col span 5) */}
          <div className="lg:col-span-5 text-left w-full lg:sticky lg:top-28">
            <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#D4AF37] uppercase mb-3 block">
              VISIT OUR CENTER
            </span>
            <h3 className="font-display font-extrabold text-[24px] md:text-[28px] leading-tight tracking-tight text-brand-charcoal mb-4">
              Visit Easy German by Rajveer Sir
            </h3>
            <p className="text-sm text-gray-500 font-sans mb-6 leading-relaxed">
              Visit our physical classrooms for personal inquiries, offline admissions, free textbook distribution, and direct language counselling face-to-face.
            </p>

            {/* Real Google Maps interactive embed container */}
            <div className="relative w-full rounded-2xl overflow-hidden border border-brand-border/60 shadow-md mb-6 bg-[#FDFCF9] h-[280px] lg:h-[400px]">
              <iframe
                id="google-maps-iframe-embed"
                className="absolute inset-0 w-full h-full"
                src="https://maps.google.com/maps?q=Easy%20German%20by%20Rajveer%20Sir&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Easy German by Rajveer Sir Indore Campus Location"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Get directions trigger button */}
            <a
              href={INSTITUTE_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-brand-charcoal hover:bg-[#A61D24] text-white font-semibold text-sm py-3 px-6 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2"
            >
              <Navigation className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
              <span>Get Directions</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
