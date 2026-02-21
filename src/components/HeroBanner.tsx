/**
 * HeroBanner.tsx — Hero section at top of the page
 *
 * Displays a featured movie with:
 * - Large background image / video preview
 * - Movie title, description, and action buttons
 * - Gradient fade into the movie grid below
 *
 * Uses the first movie from the dataset as the featured title.
 */

"use client";

import { useCallback } from "react";
import Image from "next/image";
import { movies } from "@/data/movies";
import { useMovieStore } from "@/store/useMovieStore";

export default function HeroBanner() {
  const featuredMovie = movies[0];
  const { setPlayingMovie } = useMovieStore();

  const handlePlay = useCallback(() => {
    setPlayingMovie(featuredMovie);
  }, [featuredMovie, setPlayingMovie]);

  return (
    <div className="relative h-[70vh] w-full overflow-hidden md:h-[80vh]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={featuredMovie.thumbnail}
          alt={featuredMovie.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/30" />
      </div>

      {/* Content */}
      <div className="relative flex h-full items-end pb-20 md:items-center md:pb-0">
        <div className="px-4 md:px-8 lg:px-12 max-w-2xl">
          <h1 className="text-4xl font-extrabold text-white drop-shadow-lg md:text-5xl lg:text-6xl">
            {featuredMovie.title}
          </h1>

          <p className="mt-4 text-sm text-gray-200 drop-shadow-md md:text-base lg:text-lg leading-relaxed">
            {featuredMovie.description}
          </p>

          <div className="mt-2 flex items-center gap-3 text-sm text-gray-400">
            <span className="rounded border border-gray-500 px-2 py-0.5">
              {featuredMovie.rating}
            </span>
            <span>{featuredMovie.year}</span>
            <span>•</span>
            <span>{featuredMovie.genre}</span>
            <span>•</span>
            <span>{featuredMovie.duration}</span>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 rounded-md bg-white px-6 py-2.5 font-bold text-black transition-all hover:bg-gray-200 active:scale-95"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              Play
            </button>
            <button className="flex items-center gap-2 rounded-md bg-gray-500/50 px-6 py-2.5 font-bold text-white backdrop-blur-sm transition-all hover:bg-gray-500/70 active:scale-95">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
