/**
 * Navbar.tsx — Netflix-style top navigation bar
 *
 * Features:
 * - Netflix logo (text-based for simplicity, no external assets)
 * - Transparent background that becomes solid on scroll
 * - Responsive layout with clean typography
 *
 * The navbar stays fixed at the top of the viewport and transitions
 * its background from transparent to solid black as the user scrolls.
 */

"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-40 flex items-center justify-between px-4 py-3 transition-all duration-500 md:px-8 lg:px-12 ${
        isScrolled
          ? "bg-black/95 shadow-lg shadow-black/50"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      {/* Logo */}
      <div className="flex items-center gap-8">
        <h1 className="text-2xl font-extrabold tracking-wider text-red-600 md:text-3xl">
          NETFLIX
        </h1>
        <div className="hidden items-center gap-5 md:flex">
          <span className="text-sm font-medium text-white hover:text-gray-300 cursor-pointer transition-colors">
            Home
          </span>
          <span className="text-sm text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">
            TV Shows
          </span>
          <span className="text-sm text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">
            Movies
          </span>
          <span className="text-sm text-gray-400 hover:text-gray-200 cursor-pointer transition-colors">
            New & Popular
          </span>
        </div>
      </div>

      {/* Right side — Search & Profile (decorative) */}
      <div className="flex items-center gap-4">
        <svg
          className="h-5 w-5 cursor-pointer text-white hover:text-gray-300 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <svg
          className="h-5 w-5 cursor-pointer text-white hover:text-gray-300 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        <div className="h-8 w-8 rounded bg-red-600 flex items-center justify-center">
          <span className="text-xs font-bold text-white">U</span>
        </div>
      </div>
    </nav>
  );
}
