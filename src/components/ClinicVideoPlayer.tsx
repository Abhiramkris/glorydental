'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause, Maximize2 } from 'lucide-react';

interface ClinicVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  subtitle?: string;
  badge?: string;
  aspectClass?: string;
}

export default function ClinicVideoPlayer({
  src,
  poster,
  title,
  subtitle,
  badge,
  aspectClass = 'aspect-video',
}: ClinicVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoad, setShouldLoad] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  // Lazy-load video source only when near viewport, and auto-play/pause on visibility
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          const vid = videoRef.current;
          if (vid) {
            vid
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          }
        } else {
          const vid = videoRef.current;
          if (vid && !vid.paused) {
            vid.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.25, rootMargin: '150px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Once src is attached after lazy trigger, start muted autoplay
  useEffect(() => {
    if (!shouldLoad) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
    vid
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [shouldLoad]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (vid?.requestFullscreen) {
      vid.requestFullscreen();
    }
  };

  return (
    <div
      ref={containerRef}
      onClick={togglePlay}
      className={`relative w-full ${aspectClass} rounded-3xl overflow-hidden bg-[#573011]/10 border border-[#EAE2DB] shadow-elevated group cursor-pointer select-none`}
    >
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        poster={poster}
        muted={isMuted}
        loop
        playsInline
        preload="none"
        className="w-full h-full object-cover"
      />

      {/* Subtle Bottom & Top Overlay Gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25 transition-opacity duration-300" />

      {/* Top Overlay: Badge + Audio Status Pill */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
        {badge ? (
          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#573011] text-[11px] font-bold tracking-wide shadow-sm">
            {badge}
          </span>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-sm ${
              isMuted
                ? 'bg-white/90 text-[#573011] hover:bg-white'
                : 'bg-[#573011] text-white hover:opacity-90'
            }`}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Unmute</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Sound On</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Fullscreen video"
            className="p-2 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-md transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Center Play/Pause Indicator on Hover or Pause */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
          isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-md text-[#573011] flex items-center justify-center shadow-elevated">
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
        </div>
      </div>

      {/* Bottom Caption & Controls Hint */}
      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 z-10 text-white">
        <div className="space-y-0.5">
          <h3 className="font-heading text-base sm:text-xl font-bold text-white drop-shadow-sm">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs sm:text-sm text-white/85 line-clamp-2 max-w-xl">
              {subtitle}
            </p>
          )}
        </div>
        <span className="hidden sm:inline-block shrink-0 text-[11px] font-medium text-white/80 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">
          {isPlaying ? 'Tap to pause' : 'Tap to play'}
        </span>
      </div>
    </div>
  );
}
