/**
 * movies.ts — Mock movie data
 *
 * Contains 9 movies with metadata (title, genre, year, rating, duration)
 * and sample video URLs for preview and full-screen playback.
 *
 * Video sources:
 * - Preview videos: Short sample clips from public domain / sample video providers.
 * - Full videos: Longer sample clips for full-screen playback simulation.
 *
 * All video URLs are publicly accessible .mp4 links used solely for
 * demonstration purposes in this prototype.
 */

import { Movie } from "@/types/movie";

// Sample video URLs from public sources for demonstration
const SAMPLE_VIDEOS = {
  // Short preview clips (used for hover previews)
  previews: [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
  ],
  // Full-length sample videos (used for full-screen playback)
  full: [
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  ],
};

export const movies: Movie[] = [
  {
    id: 1,
    title: "Big Buck Bunny",
    description:
      "A giant bunny seeks revenge on three bullying rodents in this animated comedy short film.",
    genre: "Animation • Comedy",
    year: 2008,
    rating: "PG",
    duration: "9m 56s",
    thumbnail: "https://peach.blender.org/wp-content/uploads/bbb-splash.png",
    previewVideo: SAMPLE_VIDEOS.previews[0],
    fullVideo: SAMPLE_VIDEOS.full[0],
  },
  {
    id: 2,
    title: "Elephant's Dream",
    description:
      "Two characters explore a surreal mechanical world where they discover their own inner nature.",
    genre: "Animation • Sci-Fi",
    year: 2006,
    rating: "PG",
    duration: "10m 54s",
    thumbnail: "https://m.media-amazon.com/images/I/61IjWfZ1FUL.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[1],
    fullVideo: SAMPLE_VIDEOS.full[1],
  },
  {
    id: 3,
    title: "Sintel",
    description:
      "A lonely young woman searches for her pet dragon and faces a devastating confrontation with the past.",
    genre: "Animation • Fantasy",
    year: 2010,
    rating: "PG-13",
    duration: "14m 48s",
    thumbnail: "https://www.opensourceforu.com/wp-content/uploads/2010/12/Image-1.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[2],
    fullVideo: SAMPLE_VIDEOS.full[2],
  },
  {
    id: 4,
    title: "Tears of Steel",
    description:
      "In a future Amsterdam, a group of warriors fights to save the world from a robot apocalypse.",
    genre: "Sci-Fi • Action",
    year: 2012,
    rating: "PG-13",
    duration: "12m 14s",
    thumbnail: "https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/E8vDc_W8CLv7-yMQu8KMEC7Rrr8/AAAABW4oMI-kk4rpA1bXPajCDnRWmByP1DfEvXl6FLQuYtNjfPOoLofumRrKya0p6pRe5kAGXRvr0i6mnEEs7gSGVFM97X1-51nLRJM0.jpg?r=656",
    previewVideo: SAMPLE_VIDEOS.previews[3],
    fullVideo: SAMPLE_VIDEOS.full[3],
  },
  {
    id: 5,
    title: "Subaru Outback",
    description:
      "An exhilarating test drive through both urban streets and rugged terrain in the Subaru Outback.",
    genre: "Documentary • Auto",
    year: 2021,
    rating: "G",
    duration: "5m 20s",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[4],
    fullVideo: SAMPLE_VIDEOS.full[4],
  },
  {
    id: 6,
    title: "Volkswagen GTI Review",
    description:
      "A comprehensive review of the Volkswagen GTI, covering performance, design, and driving experience.",
    genre: "Documentary • Auto",
    year: 2020,
    rating: "G",
    duration: "6m 10s",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/VolkswagenGTIReview.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[5],
    fullVideo: SAMPLE_VIDEOS.full[5],
  },
  {
    id: 7,
    title: "Bullrun Rally",
    description:
      "Follow the wild cross-country rally race featuring exotic supercars and unforgettable adventures.",
    genre: "Documentary • Sport",
    year: 2019,
    rating: "PG",
    duration: "4m 55s",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/WeAreGoingOnBullrun.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[6],
    fullVideo: SAMPLE_VIDEOS.full[6],
  },
  {
    id: 8,
    title: "Budget Supercars",
    description:
      "What supercar can you get for just one thousand dollars? A humorous deep-dive into budget exotics.",
    genre: "Documentary • Comedy",
    year: 2018,
    rating: "G",
    duration: "7m 32s",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/WhatCarCanYouGetForAGrand.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[7],
    fullVideo: SAMPLE_VIDEOS.full[7],
  },
  {
    id: 9,
    title: "For Bigger Blazes",
    description:
      "An action-packed short featuring intense fire sequences and dramatic visual effects.",
    genre: "Action • Drama",
    year: 2015,
    rating: "PG-13",
    duration: "15s",
    thumbnail: "https://storage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    previewVideo: SAMPLE_VIDEOS.previews[8],
    fullVideo: SAMPLE_VIDEOS.full[8],
  },
];
