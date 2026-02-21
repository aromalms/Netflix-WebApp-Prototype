/**
 * Movie type definition
 * Represents a single movie entity with all metadata needed for display and playback.
 */
export interface Movie {
  id: number;
  title: string;
  description: string;
  genre: string;
  year: number;
  rating: string;
  duration: string;
  thumbnail: string;
  previewVideo: string;
  fullVideo: string;
}
