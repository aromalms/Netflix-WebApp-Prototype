/**
 * useMovieStore.ts — Global state management using Zustand
 *
 * Manages the application-wide state for:
 * - Currently hovered movie (triggers preview video)
 * - Currently playing movie (full-screen playback mode)
 * - Cursor visibility during full-screen playback
 *
 * Zustand was chosen for its minimal boilerplate, zero-config setup,
 * and excellent TypeScript support — ideal for a focused prototype.
 */

import { create } from "zustand";
import { Movie } from "@/types/movie";

interface MovieState {
  /** The movie currently being hovered (preview plays in card) */
  hoveredMovie: Movie | null;
  /** The movie selected for full-screen playback */
  playingMovie: Movie | null;
  /** Whether the cursor/back button is visible during full-screen */
  isCursorVisible: boolean;

  /** Set the currently hovered movie (null to clear) */
  setHoveredMovie: (movie: Movie | null) => void;
  /** Set a movie for full-screen playback (null to return to grid) */
  setPlayingMovie: (movie: Movie | null) => void;
  /** Toggle cursor visibility during full-screen playback */
  setIsCursorVisible: (visible: boolean) => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  hoveredMovie: null,
  playingMovie: null,
  isCursorVisible: false,

  setHoveredMovie: (movie) => set({ hoveredMovie: movie }),
  setPlayingMovie: (movie) => set({ playingMovie: movie, isCursorVisible: false }),
  setIsCursorVisible: (visible) => set({ isCursorVisible: visible }),
}));
