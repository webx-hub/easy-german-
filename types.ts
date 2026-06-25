/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Play, Youtube, Film, X } from "lucide-react";
import { VIDEOS_DATA, INSTITUTE_DETAILS } from "../data";

export const Videos: React.FC = () => {
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  const mainVideo = VIDEOS_DATA[0];
  const listVideos = VIDEOS_DATA.slice(1);

  return (
    <section
      id="videos"
      className="py-20 md:py-32 bg-[#0F0F0F] text-[#FDFCF9] border-t border-white/5 relative overflow-hidden"
    >
      {/* Background radial soft light decor */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#A61D24]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-24">
          <span className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] text-[#D4AF37] uppercase">
            VIDEO SHOWCASE
          </span>
          <h2 className="font-display font-extrabold text-[30px] md:text-[40px] tracking-tight text-white mt-2">
            See how the classes work.
          </h2>
          <p className="text-sm md:text-base text-gray-400 font-sans mt-3 max-w-xl">
            Watch real classroom sessions, interactive grammar explanations, live student conversations, and career counseling sessions for Germany.
          </p>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* LEFT: One Large Featured Video (Col span 7) */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              onClick={() => setSelectedVideoId(mainVideo.youtubeId)}
              className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer bg-black"
            >
              <img
                src={mainVideo.thumbnailUrl}
                alt={mainVideo.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Play Overlay Button */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/35 transition-colors">
                <div className="w-16 h-16 rounded-full bg-[#A61D24] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-6 h-6 fill-white ml-1" />
                </div>
              </div>
              {/* Duration and Type Badge */}
              <span className="absolute bottom-4 right-4 bg-brand-charcoal/80 text-white font-mono text-xs px-2.5 py-1 rounded">
                {mainVideo.duration}
              </span>
              <span className="absolute top-4 left-4 bg-[#A61D24] text-white font-sans font-bold text-[10px] uppercase tracking-widest px-2.5 py-1 rounded">
                FEATURED SESSION
              </span>
            </div>
            
            <h3 className="text-lg md:text-xl font-display font-bold text-white text-left mt-4 mb-2 leading-snug">
              {mainVideo.title}
            </h3>
            <p className="text-xs md:text-sm text-gray-400 text-left font-sans">
              Watch this comprehensive live classroom demo. See Rajveer Sir explaining Nominative & Accusative cases with step-by-step practical German worksheets.
            </p>
          </div>

          {/* RIGHT: Three Smaller Video Previews (Col span 5) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <p className="text-xs font-sans font-bold text-[#D4AF37] tracking-widest uppercase text-left border-b border-white/10 pb-2">
              MORE LESSONS & FEEDBACKS
            </p>

            <div className="flex flex-col gap-4">
              {listVideos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => setSelectedVideoId(video.youtubeId)}
                  className="flex gap-4 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.06] transition-all duration-300 cursor-pointer items-center group text-left"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video w-28 md:w-36 shrink-0 rounded-lg overflow-hidden bg-black border border-white/10">
                    <img
                      src={video.thumbnailUrl}
                      alt={video.title}
                      className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#A61D24] text-white flex items-center justify-center transition-colors">
                        <Play className="w-3.5 h-3.5 fill-white" />
                      </div>
                    </div>
                    <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] font-mono px-1 rounded text-white">
                      {video.duration}
                    </span>
                  </div>

                  {/* Metadata */}
                  <div className="flex flex-col">
                    <span className="text-[9px] font-sans font-extrabold text-[#D4AF37] uppercase tracking-wider mb-1">
                      {video.type} session
                    </span>
                    <h4 className="text-xs md:text-sm font-display font-bold text-white line-clamp-2 leading-snug group-hover:text-[#D4AF37] transition-colors">
                      {video.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Global Action CTA row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={INSTITUTE_DETAILS.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#A61D24] hover:bg-[#8A151B] text-white font-semibold text-xs md:text-sm py-3.5 px-6 rounded-md transition-all flex items-center justify-center gap-2 h-12"
          >
            <Youtube className="w-4 h-4 fill-white" />
            <span>View All on YouTube</span>
          </a>

          <a
            href={INSTITUTE_DETAILS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-xs md:text-sm py-3.5 px-6 rounded-md transition-all flex items-center justify-center gap-2 h-12"
          >
            <Film className="w-4 h-4 text-pink-400" />
            <span>View Instagram Reels</span>
          </a>
        </div>

      </div>

      {/* MODAL LIGHTBOX PLAYER */}
      {selectedVideoId && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-[12px] flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={() => setSelectedVideoId(null)} />
          
          <div className="relative w-full max-w-4xl bg-brand-charcoal rounded-2xl overflow-hidden border border-white/10 z-10 shadow-2xl">
            {/* Header / Close controls */}
            <div className="flex justify-between items-center p-4 border-b border-white/5 bg-[#0F0F0F]">
              <span className="text-xs md:text-sm font-display font-bold text-gray-400 tracking-wide uppercase">
                Now Playing: Lesson Demo
              </span>
              <button
                onClick={() => setSelectedVideoId(null)}
                className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/5 transition-colors focus:outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Video container */}
            <div className="relative aspect-video bg-black">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${selectedVideoId}?autoplay=1`}
                title="German Video Lesson"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Footer help CTA */}
            <div className="p-4 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0F0F0F]">
              <p className="text-xs text-gray-400 text-center sm:text-left leading-relaxed">
                Want to attend live classes with direct speaking practice and doubts clearing? Register your inquiry below.
              </p>
              <button
                onClick={() => {
                  setSelectedVideoId(null);
                  const el = document.getElementById("contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full sm:w-auto bg-white hover:bg-brand-gold text-brand-charcoal font-semibold text-xs py-2 px-5 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Free Trial Session
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
