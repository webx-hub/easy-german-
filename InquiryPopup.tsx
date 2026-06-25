/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { WhatsAppIcon } from "./Header";
import { INSTITUTE_DETAILS } from "../data";

const GENERAL_WHATSAPP_MSG = `Hello Easy German by Rajveer Sir,
I would like to know more about your German language courses from A1 to B2.
Please share course details, batch timings, fees and admission guidance.
Thank you.`;

const GENERAL_WHATSAPP_LINK = `https://wa.me/919131688225?text=${encodeURIComponent(GENERAL_WHATSAPP_MSG)}`;

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 select-none group"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Tooltip on Left */}
      <div
        className={`bg-brand-charcoal text-white text-[11px] font-sans font-bold tracking-wider uppercase px-3 py-1.5 rounded-md shadow-md transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/5 ${
          showTooltip
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-2"
        }`}
      >
        Chat on WhatsApp
      </div>

      {/* Floating Button circle */}
      <a
        href={GENERAL_WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 md:w-14 md:h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none"
        aria-label="Contact Easy German on WhatsApp"
      >
        <WhatsAppIcon className="w-6 h-6 md:w-7 md:h-7 fill-white" />
      </a>
    </div>
  );
};
