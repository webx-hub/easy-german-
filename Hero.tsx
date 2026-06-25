/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Check, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { INSTITUTE_DETAILS } from "../data";

export const EnquiryModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("Not Sure Yet / Need Guidance");
  const [purpose, setPurpose] = useState("Study in Germany");
  const [message, setMessage] = useState("");

  // Validation States
  const [errors, setErrors] = useState<{
    fullName?: string;
    mobileNumber?: string;
    emailAddress?: string;
  }>({});

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const customEvent = e as CustomEvent<{ course?: string }>;
      const course = customEvent.detail?.course;
      
      if (course === "A1") {
        setSelectedCourse("A1 German Course");
      } else if (course === "A2") {
        setSelectedCourse("A2 German Course");
      } else if (course === "B1") {
        setSelectedCourse("B1 German Course");
      } else if (course === "B2") {
        setSelectedCourse("B2 German Course");
      } else {
        setSelectedCourse("Not Sure Yet / Need Guidance");
      }

      // Reset form states
      setFullName("");
      setMobileNumber("");
      setEmailAddress("");
      setMessage("");
      setErrors({});
      setIsSubmitted(false);
      setIsOpen(true);
    };

    window.addEventListener("open-enquiry-modal", handleOpenModal);
    return () => {
      window.removeEventListener("open-enquiry-modal", handleOpenModal);
    };
  }, []);

  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    }
    
    const cleanPhone = mobileNumber.replace(/\D/g, "");
    if (!mobileNumber.trim()) {
      newErrors.mobileNumber = "Please enter your mobile number.";
    } else if (cleanPhone.length < 10) {
      newErrors.mobileNumber = "Please enter a valid 10-digit mobile number.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailAddress.trim()) {
      newErrors.emailAddress = "Please enter your email address.";
    } else if (!emailRegex.test(emailAddress)) {
      newErrors.emailAddress = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDismiss = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      // Disable popups by setting the dismissed state in localStorage
      localStorage.setItem(
        "easy_german_popup_dismissed_state",
        JSON.stringify({
          shownAt: Date.now(),
          dismissed: true,
        })
      );

      // Format WhatsApp message
      const formattedMsg = `Hello Easy German by Rajveer Sir,
I would like to enquire about the following German course.
Name: ${fullName.trim()}
Mobile Number: ${mobileNumber.trim()}
Email: ${emailAddress.trim()}
Interested Course: ${selectedCourse}
Goal: ${purpose}
Message: ${message.trim() || "None"}
Please share the next batch details, timings and admission guidance.
Thank you.`;

      // Open WhatsApp in a new tab
      window.open(
        `https://wa.me/919131688225?text=${encodeURIComponent(formattedMsg)}`,
        "_blank"
      );

      // Auto close modal after showing the success state for some seconds
      setTimeout(() => {
        setIsOpen(false);
      }, 6000);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-brand-charcoal/45 backdrop-blur-[4px]">
          {/* Overlay background dismiss */}
          <div className="absolute inset-0" onClick={handleDismiss} />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="relative w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl p-6 md:p-8 shadow-2xl z-10 text-left overflow-hidden border-t sm:border border-brand-border/60"
          >
            {/* Elegant Top Gold & Red Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#A61D24] to-[#D4AF37]" />

            {/* Header section */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[9px] font-sans font-bold tracking-widest text-[#A61D24] uppercase mb-1 block">
                  ADMISSIONS OPEN · A1 TO B2
                </span>
                <h3 className="font-display font-extrabold text-xl md:text-2xl text-brand-charcoal">
                  Course Enquiry Form
                </h3>
              </div>
              <button
                onClick={handleDismiss}
                className="p-1.5 rounded-full text-gray-400 hover:text-brand-charcoal hover:bg-gray-100 transition-all focus:outline-none"
                aria-label="Close enquiry form"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isSubmitted ? (
              /* Success Screen */
              <div className="text-center py-8 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mb-6 shadow-md animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="font-display font-bold text-2xl text-brand-charcoal mb-3">
                  Inquiry Initiated!
                </h4>
                <p className="text-sm text-gray-600 font-sans leading-relaxed max-w-sm mb-4">
                  Your enquiry details are ready in WhatsApp. Please tap <strong>Send</strong> there to complete your enquiry.
                </p>
                <p className="text-xs text-gray-400 font-sans italic">
                  This form will close automatically.
                </p>
              </div>
            ) : (
              /* Core Form */
              <form onSubmit={handleSubmit} className="space-y-4 max-h-[80vh] overflow-y-auto pr-1">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aman Sharma"
                    className={`w-full bg-[#FDFCF9] border ${
                      errors.fullName ? "border-red-500 focus:border-red-500" : "border-brand-border/80 focus:border-brand-red"
                    } focus:outline-none rounded-lg px-3.5 py-2.5 text-xs text-brand-charcoal font-sans transition-all`}
                  />
                  {errors.fullName && (
                    <p className="text-[10px] text-red-500 font-sans mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Mobile Number */}
                  <div>
                    <label className="block text-[11px] font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full bg-[#FDFCF9] border ${
                        errors.mobileNumber ? "border-red-500 focus:border-red-500" : "border-brand-border/80 focus:border-brand-red"
                      } focus:outline-none rounded-lg px-3.5 py-2.5 text-xs text-brand-charcoal font-sans transition-all`}
                    />
                    {errors.mobileNumber && (
                      <p className="text-[10px] text-red-500 font-sans mt-1">{errors.mobileNumber}</p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-[11px] font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder="e.g. aman@example.com"
                      className={`w-full bg-[#FDFCF9] border ${
                        errors.emailAddress ? "border-red-500 focus:border-red-500" : "border-brand-border/80 focus:border-brand-red"
                      } focus:outline-none rounded-lg px-3.5 py-2.5 text-xs text-brand-charcoal font-sans transition-all`}
                    />
                    {errors.emailAddress && (
                      <p className="text-[10px] text-red-500 font-sans mt-1">{errors.emailAddress}</p>
                    )}
                  </div>
                </div>

                {/* Course Selection */}
                <div>
                  <label className="block text-[11px] font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-1">
                    Selected Course
                  </label>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-3 py-2.5 text-xs text-brand-charcoal font-sans transition-all cursor-pointer"
                  >
                    <option value="A1 German Course">A1 German Course — Foundation</option>
                    <option value="A2 German Course">A2 German Course — Elementary</option>
                    <option value="B1 German Course">B1 German Course — Intermediate</option>
                    <option value="B2 German Course">B2 German Course — Upper Intermediate</option>
                    <option value="Not Sure Yet / Need Guidance">Not Sure Yet / Need Guidance</option>
                  </select>
                </div>

                {/* Purpose / Goal Selection */}
                <div>
                  <label className="block text-[11px] font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-1">
                    Purpose / Goal
                  </label>
                  <select
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-3 py-2.5 text-xs text-brand-charcoal font-sans transition-all cursor-pointer"
                  >
                    <option value="Study in Germany">Study in Germany</option>
                    <option value="Ausbildung">Ausbildung</option>
                    <option value="Job in Germany">Job in Germany</option>
                    <option value="German Language Learning">German Language Learning</option>
                    <option value="Goethe Exam Preparation">Goethe Exam Preparation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Message / Questions */}
                <div>
                  <label className="block text-[11px] font-sans font-bold tracking-wider text-brand-charcoal uppercase mb-1">
                    Message / Questions
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your background or any specific queries you have..."
                    className="w-full bg-[#FDFCF9] border border-brand-border/80 focus:border-brand-red focus:outline-none rounded-lg px-3.5 py-2.5 text-xs text-brand-charcoal font-sans transition-all resize-none"
                  />
                </div>

                {/* Primary Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-sm py-3 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5 h-11 cursor-pointer mt-2"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Send Inquiry</span>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
