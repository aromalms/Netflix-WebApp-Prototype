/**
 * MovieGrid.tsx — Responsive grid layout for the 9 movies
 *
 * Arranges MovieCard components in a responsive CSS grid:
 * - Mobile:  1 column
 * - Tablet:  2 columns
 * - Desktop: 3 columns  (3×3 grid for 9 movies)
 *
 * Accepts a category title for section headers (e.g., "Trending Now").
 */

"use client";

import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

interface MovieGridProps {
  title: string;
  movies: Movie[];
}

export default function MovieGrid({ title, movies }: MovieGridProps) {
  return (
    <section className="px-4 py-6 md:px-8 lg:px-12">
      <h2 className="mb-4 text-xl font-bold text-white md:text-2xl">
        {title}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
