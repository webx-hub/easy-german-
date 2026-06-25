/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { HeaderLogo } from "./OfficialLogo";
import { INSTITUTE_DETAILS } from "../data";

// Custom high-quality SVG WhatsApp icon
export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.012 2c-5.508 0-9.988 4.479-9.988 9.987 0 1.764.46 3.42 1.262 4.871l-1.341 4.903 5.016-1.315c1.4.764 2.99 1.199 4.675 1.199 5.508 0 9.988-4.479 9.988-9.987s-4.48-9.987-9.988-9.987zm4.993 14.1c-.206.581-1.211 1.111-1.666 1.173-.415.056-.96.082-1.583-.117-.384-.122-.871-.295-1.486-.558-2.619-1.122-4.309-3.792-4.441-3.967-.132-.174-1.077-1.433-1.077-2.732 0-1.301.681-1.939.923-2.203.242-.264.529-.33.705-.33.176 0 .352.001.507.008.163.007.382-.061.597.458.221.531.758 1.844.824 1.977.066.132.11.286.022.463-.088.177-.132.286-.264.441-.132.155-.278.347-.396.463-.132.132-.271.277-.117.54.154.264.681 1.117 1.458 1.808.999.89 1.84 1.167 2.104 1.299.264.133.418.11.573-.066.155-.176.66-.773.836-1.037.176-.264.352-.221.595-.132.242.088 1.54.729 1.804.861.264.132.44.198.506.309.066.111.066.643-.14 1.224z" />
    </svg>
  );
};

export const GENERAL_WHATSAPP_MSG = `Hello Easy German by Rajveer Sir,
I would like to know more about your German language courses from A1 to B2.
Please share course details, batch timings, fees and admission guidance.
Thank you.`;

export const GENERAL_WHATSAPP_LINK = `https://wa.me/919131688225?text=${encodeURIComponent(GENERAL_WHATSAPP_MSG)}`;

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor page scroll to shrink the header and stick
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Set up intersection observer to track which section is currently visible (ScrollSpy)
  useEffect(() => {
    const sections = ["home", "courses", "about-us", "free-a2-series", "videos", "student-reviews", "contact"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-120px 0px -50% 0px", // Adjust for header height
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "courses", label: "Courses" },
    { id: "about-us", label: "About Us" },
    { id: "free-a2-series", label: "Free A2 Series" },
    { id: "videos", label: "Videos" },
    { id: "student-reviews", label: "Student Reviews" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = id === "home" ? 0 : 100; // offset for sticky header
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
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-[14px] shadow-sm border-b border-brand-border/40 py-1"
            : "bg-[#FDFCF9]/95 md:bg-transparent md:backdrop-blur-none border-b border-brand-border/30 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TOP ROW (Hidden or simplified on scroll on desktop, always visible on mobile) */}
          <div className="flex justify-between items-center h-12 border-b border-gray-100/60 pb-2 md:flex">
            {/* Logo */}
            <div
              className="cursor-pointer"
              onClick={() => handleNavClick("home")}
            >
              <HeaderLogo showSubtitle={!isScrolled} />
            </div>

            {/* Top Right Utilities */}
            <div className="hidden md:flex items-center gap-6 text-xs font-sans font-medium text-gray-600">
              {/* Official status text */}
              <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                GERMAN LANGUAGE INSTITUTE
              </span>

              {/* Direct WhatsApp Us link */}
              <a
                href={GENERAL_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-brand-red transition-colors text-emerald-700 font-bold"
              >
                <WhatsAppIcon className="w-4 h-4 fill-emerald-600" />
                <span>WhatsApp Us</span>
              </a>

              {/* Language Dropdown Selector */}
              <div className="flex items-center gap-1 border-l border-gray-200 pl-4 text-gray-500 cursor-not-allowed">
                <span>English</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-brand-charcoal hover:bg-gray-100 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* BOTTOM ROW (Desktop Nav menu, hidden on mobile) */}
          <div className="hidden md:flex justify-between items-center pt-2.5 pb-0.5">
            {/* Links */}
            <nav className="flex items-center gap-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1.5 text-[14px] font-sans font-medium tracking-wide transition-all hover:text-brand-red cursor-pointer ${
                    activeSection === item.id
                      ? "text-brand-red font-semibold"
                      : "text-gray-600"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-red rounded-full" />
                  )}
                </button>
              ))}
            </nav>

            {/* Bottom Row CTA Button */}
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "Need Guidance" } }));
              }}
              className="bg-brand-charcoal hover:bg-brand-red text-white text-xs md:text-sm font-semibold tracking-wide py-2 px-5 rounded-md shadow-sm transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 fill-white" />
              <span>Enquire on WhatsApp</span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE FULL-SCREEN GLASS DROPDOWN MENU */}
      <div
        className={`fixed inset-0 z-30 bg-[#0F0F11]/90 backdrop-blur-[16px] transition-all duration-500 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col h-full justify-between pt-24 pb-8 px-6 text-center">
          {/* Centered navigation items */}
          <nav className="flex flex-col gap-6 items-center">
            {menuItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-xl font-display font-medium tracking-wide transition-all ${
                  activeSection === item.id ? "text-brand-red font-bold text-2xl" : "text-gray-300 hover:text-white"
                }`}
                style={{
                  animationDelay: `${idx * 50}ms`,
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Bottom mobile CTA and metadata */}
          <div className="flex flex-col items-center gap-4 border-t border-gray-800 pt-6">
            <span className="text-[10px] tracking-widest text-gray-500 font-bold uppercase">
              GERMAN LANGUAGE INSTITUTE
            </span>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent("open-enquiry-modal", { detail: { course: "Need Guidance" } }));
              }}
              className="w-full bg-[#A61D24] text-white font-semibold text-base py-3 px-6 rounded-md shadow-lg hover:bg-[#8A151B] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <WhatsAppIcon className="w-5 h-5 fill-white" />
              <span>Enquire on WhatsApp</span>
            </button>
            <p className="text-xs text-gray-500 mt-2">© 2026 Easy German by Rajveer Sir</p>
          </div>
        </div>
      </div>
    </>
  );
};
