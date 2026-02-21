/**
 * MovieCard.tsx — Individual movie card with hover preview
 *
 * Displays a movie thumbnail that:
 * - Shows the movie poster image by default
 * - Plays a muted video preview when hovered (only one at a time)
 * - Scales up with a smooth transition on hover
 * - Shows movie metadata (title, genre, year, rating) on hover
 * - Triggers full-screen playback when clicked
 *
 * The component uses Zustand store to coordinate which movie
 * is currently being previewed, ensuring only one plays at a time.
 */

"use client";

import { useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { Movie } from "@/types/movie";
import { useMovieStore } from "@/store/useMovieStore";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { hoveredMovie, setHoveredMovie, setPlayingMovie } = useMovieStore();
  const isHovered = hoveredMovie?.id === movie.id;

  // Play/pause video based on hover state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isHovered) {
      video.currentTime = 0;
      video.play().catch(() => {
        // Autoplay may be blocked by browser; silent catch
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isHovered]);

  const handleMouseEnter = useCallback(() => {
    setHoveredMovie(movie);
  }, [movie, setHoveredMovie]);

  const handleMouseLeave = useCallback(() => {
    setHoveredMovie(null);
  }, [setHoveredMovie]);

  const handleClick = useCallback(() => {
    setPlayingMovie(movie);
  }, [movie, setPlayingMovie]);

  return (
    <div
      className="group relative cursor-pointer overflow-hidden rounded-md transition-all duration-300 ease-in-out"
      style={{
        transform: isHovered ? "scale(1.08)" : "scale(1)",
        zIndex: isHovered ? 20 : 1,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={`Play ${movie.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
    >
      {/* Movie Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden rounded-md bg-zinc-900">
        {/* Poster Image — visible when not hovered */}
        <Image
          src={movie.thumbnail}
          alt={movie.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-opacity duration-500 ${
            isHovered ? "opacity-0" : "opacity-100"
          }`}
          loading="lazy"
        />

        {/* Preview Video — visible when hovered */}
        <video
          ref={videoRef}
          src={movie.previewVideo}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Gradient Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Play Icon */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="rounded-full bg-white/20 p-3 backdrop-blur-sm transition-transform duration-200 hover:scale-110">
            <svg
              className="h-8 w-8 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Movie Info Overlay */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 transition-all duration-300 ${
            isHovered
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          <h3 className="text-sm font-bold text-white md:text-base truncate">
            {movie.title}
          </h3>
          <div className="mt-1 flex items-center gap-2 text-xs text-gray-300">
            <span className="rounded border border-gray-500 px-1 py-0.5 text-[10px]">
              {movie.rating}
            </span>
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.duration}</span>
          </div>
          <p className="mt-1 text-xs text-gray-400 truncate">{movie.genre}</p>
        </div>
      </div>
    </div>
  );
}
