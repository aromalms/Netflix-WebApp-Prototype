/**
 * FullScreenPlayer.tsx — Netflix-style full-screen video player
 *
 * Premium playback experience with:
 * - Clickable progress/seek bar with hover time preview
 * - Play/Pause toggle (center + bottom bar)
 * - Rewind 10s / Forward 10s
 * - Volume slider with mute toggle
 * - Current time / Duration timestamp display
 * - Fullscreen toggle
 * - Movie title + episode info
 * - Back button (top-left, transparent)
 * - Controls auto-hide after 3s of mouse inactivity
 * - Cursor hides when controls are hidden
 * - Keyboard: Space = play/pause, Escape = back, Left/Right = seek
 */

"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useMovieStore } from "@/store/useMovieStore";

// Format seconds to h:mm:ss or m:ss
function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return "0:00";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function FullScreenPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const { playingMovie, setPlayingMovie, isCursorVisible, setIsCursorVisible } =
    useMovieStore();

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverX, setHoverX] = useState(0);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const progress = duration ? (currentTime / duration) * 100 : 0;

  // ── Auto-play on mount ──
  useEffect(() => {
    if (playingMovie && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
    return () => {
      setCurrentTime(0);
      setDuration(0);
      setIsPlaying(false);
    };
  }, [playingMovie]);

  // ── Time update ──
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTime = () => setCurrentTime(video.currentTime);
    const onMeta = () => setDuration(video.duration);
    const onEnd = () => setIsPlaying(false);
    video.addEventListener("timeupdate", onTime);
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("ended", onEnd);
    return () => {
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("ended", onEnd);
    };
  }, [playingMovie]);

  // ── Show/hide controls ──
  const handleMouseMove = useCallback(() => {
    setIsCursorVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setIsCursorVisible(false), 3000);
  }, [setIsCursorVisible]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  // ── Play / Pause ──
  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  // ── Seek ──
  const seek = useCallback((seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + seconds));
  }, []);

  // ── Click on progress bar to seek ──
  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const bar = progressRef.current;
      const video = videoRef.current;
      if (!bar || !video || !duration) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      video.currentTime = ratio * duration;
      setCurrentTime(ratio * duration);
    },
    [duration]
  );

  // ── Hover on progress bar → preview time ──
  const handleProgressHover = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const bar = progressRef.current;
      if (!bar || !duration) return;
      const rect = bar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      setHoverTime(ratio * duration);
      setHoverX(e.clientX - rect.left);
    },
    [duration]
  );

  // ── Volume ──
  const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (videoRef.current) {
      videoRef.current.volume = v;
      videoRef.current.muted = v === 0;
      setIsMuted(v === 0);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isMuted) {
      video.muted = false;
      setIsMuted(false);
      if (volume === 0) {
        setVolume(0.5);
        video.volume = 0.5;
      }
    } else {
      video.muted = true;
      setIsMuted(true);
    }
  }, [isMuted, volume]);

  // ── Fullscreen ──
  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      el.requestFullscreen();
    }
  }, []);

  // ── Back ──
  const handleBack = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setPlayingMovie(null);
  }, [setPlayingMovie]);

  // ── Keyboard shortcuts ──
  useEffect(() => {
    if (!playingMovie) return;
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          handleBack();
          break;
        case " ":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowLeft":
          seek(-10);
          break;
        case "ArrowRight":
          seek(10);
          break;
        case "ArrowUp":
          e.preventDefault();
          if (videoRef.current) {
            const v = Math.min(1, videoRef.current.volume + 0.1);
            videoRef.current.volume = v;
            setVolume(v);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          if (videoRef.current) {
            const v = Math.max(0, videoRef.current.volume - 0.1);
            videoRef.current.volume = v;
            setVolume(v);
          }
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "m":
        case "M":
          toggleMute();
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playingMovie, handleBack, togglePlay, seek, toggleFullscreen, toggleMute]);

  if (!playingMovie) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black"
      onMouseMove={handleMouseMove}
      style={{ cursor: isCursorVisible ? "default" : "none" }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        src={playingMovie.fullVideo}
        className="h-full w-full object-contain"
        autoPlay
        playsInline
        onClick={togglePlay}
      />

      {/* ─── Controls Overlay ─── */}
      <div
        className={`absolute inset-0 flex flex-col justify-between transition-opacity duration-500 ${
          isCursorVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* ── Top Gradient + Back Button ── */}
        <div className="bg-gradient-to-b from-black/70 via-black/30 to-transparent px-4 pb-16 pt-4 md:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 rounded-full bg-black/30 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/50"
              aria-label="Back to browse"
            >
              {/* Arrow Left */}
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <span className="hidden text-lg font-semibold text-white drop-shadow md:block">
              Back to Browse
            </span>
          </div>
        </div>

        {/* ── Center Play/Pause (large, fades in) ── */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button
            onClick={togglePlay}
            className="pointer-events-auto rounded-full bg-black/30 p-5 text-white backdrop-blur-sm transition hover:bg-black/50 hover:scale-110"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              /* Pause icon */
              <svg className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              /* Play icon */
              <svg className="h-12 w-12 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>

        {/* ── Bottom Controls ── */}
        <div className="bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-4 pt-20 md:px-8 md:pb-6">
          {/* Movie title */}
          <h2 className="mb-3 text-lg font-bold text-white drop-shadow-lg md:text-2xl">
            {playingMovie.title}
          </h2>

          {/* ── Progress / Seek Bar ── */}
          <div
            ref={progressRef}
            className="group/bar relative mb-3 h-[5px] w-full cursor-pointer rounded-full bg-white/25 transition-all hover:h-[7px]"
            onClick={handleProgressClick}
            onMouseMove={handleProgressHover}
            onMouseLeave={() => setHoverTime(null)}
          >
            {/* Buffered / loaded (simulated at 80%) */}
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-white/20"
              style={{ width: `${Math.min(progress + 15, 100)}%` }}
            />
            {/* Current progress (red) */}
            <div
              className="absolute left-0 top-0 h-full rounded-full bg-[#E50914] transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
            {/* Scrubber dot */}
            <div
              className="absolute top-1/2 h-[14px] w-[14px] -translate-y-1/2 rounded-full bg-[#E50914] opacity-0 shadow-lg transition-opacity group-hover/bar:opacity-100"
              style={{ left: `calc(${progress}% - 7px)` }}
            />
            {/* Hover time tooltip */}
            {hoverTime !== null && (
              <div
                className="absolute -top-9 -translate-x-1/2 rounded bg-black/90 px-2 py-1 text-xs font-medium text-white shadow"
                style={{ left: `${hoverX}px` }}
              >
                {formatTime(hoverTime)}
              </div>
            )}
          </div>

          {/* ── Bottom Row: controls + time + volume + fullscreen ── */}
          <div className="flex items-center justify-between">
            {/* Left side */}
            <div className="flex items-center gap-3 md:gap-5">
              {/* Play/Pause */}
              <button onClick={togglePlay} className="text-white transition hover:text-gray-300" aria-label="Play/Pause">
                {isPlaying ? (
                  <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              {/* Rewind 10s */}
              <button onClick={() => seek(-10)} className="text-white transition hover:text-gray-300" aria-label="Rewind 10s">
                <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 8.25l-3-3 3-3" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 5.25H15a5.25 5.25 0 010 10.5H12" />
                  <text x="7" y="20" fontSize="8" fill="currentColor" fontFamily="sans-serif" fontWeight="600">10</text>
                </svg>
              </button>

              {/* Forward 10s */}
              <button onClick={() => seek(10)} className="text-white transition hover:text-gray-300" aria-label="Forward 10s">
                <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 8.25l3-3-3-3" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 5.25H9a5.25 5.25 0 000 10.5H12" />
                  <text x="7" y="20" fontSize="8" fill="currentColor" fontFamily="sans-serif" fontWeight="600">10</text>
                </svg>
              </button>

              {/* Volume */}
              <div
                className="relative flex items-center"
                onMouseEnter={() => setShowVolumeSlider(true)}
                onMouseLeave={() => setShowVolumeSlider(false)}
              >
                <button onClick={toggleMute} className="text-white transition hover:text-gray-300" aria-label="Mute">
                  {isMuted || volume === 0 ? (
                    /* Muted icon */
                    <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 003.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
                    </svg>
                  ) : volume < 0.5 ? (
                    /* Low volume */
                    <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M7 9v6h4l5 5V4l-5 5H7z" />
                    </svg>
                  ) : (
                    /* Full volume */
                    <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    </svg>
                  )}
                </button>
                {/* Volume Slider */}
                <div
                  className={`ml-2 flex items-center overflow-hidden transition-all duration-300 ${
                    showVolumeSlider ? "w-24 opacity-100" : "w-0 opacity-0"
                  }`}
                >
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/30 accent-[#E50914]"
                  />
                </div>
              </div>

              {/* Timestamp */}
              <span className="ml-1 text-sm font-medium tabular-nums text-white/90">
                {formatTime(currentTime)}
                <span className="mx-1 text-white/40">/</span>
                {formatTime(duration)}
              </span>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3 md:gap-4">
              {/* Genre badge */}
              <span className="hidden rounded bg-white/10 px-2 py-0.5 text-xs text-gray-300 md:inline-block">
                {playingMovie.genre}
              </span>

              {/* Fullscreen */}
              <button onClick={toggleFullscreen} className="text-white transition hover:text-gray-300" aria-label="Fullscreen">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9m11.25-5.25v4.5m0-4.5h-4.5m4.5 0L15 9m-11.25 11.25v-4.5m0 4.5h4.5m-4.5 0L9 15m11.25 5.25v-4.5m0 4.5h-4.5m4.5 0L15 15" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
