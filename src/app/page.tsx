/**
 * page.tsx — Main entry page for the Netflix Clone
 *
 * This is the home page that orchestrates:
 * 1. Navbar — Fixed top navigation bar
 * 2. HeroBanner — Featured movie hero section
 * 3. MovieGrid — Responsive grid of 9 movie cards with hover preview
 * 4. FullScreenPlayer — Overlay player for full-screen playback
 * 5. Footer — Simple decorative footer
 *
 * The page conditionally renders: when a movie is selected for
 * full-screen playback (via Zustand store), the FullScreenPlayer
 * covers the entire viewport. Otherwise, the main browse page is shown.
 */

"use client";

import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import MovieGrid from "@/components/MovieGrid";
import FullScreenPlayer from "@/components/FullScreenPlayer";
import Footer from "@/components/Footer";
import { movies } from "@/data/movies";
import { useMovieStore } from "@/store/useMovieStore";

export default function Home() {
  const { playingMovie } = useMovieStore();

  return (
    <>
      {/* Full-Screen Player Overlay — shown when a movie is playing */}
      <FullScreenPlayer />

      {/* Main Browse Page — hidden when a movie is playing */}
      <main
        className={`min-h-screen transition-opacity duration-300 ${
          playingMovie ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <Navbar />
        <HeroBanner />

        {/* Movie Sections */}
        <div className="-mt-20 relative z-10">
          <MovieGrid title="Trending Now" movies={movies.slice(0, 3)} />
          <MovieGrid title="Popular on Netflix" movies={movies.slice(3, 6)} />
          <MovieGrid title="New Releases" movies={movies.slice(6, 9)} />
        </div>

        <Footer />
      </main>
    </>
  );
}
