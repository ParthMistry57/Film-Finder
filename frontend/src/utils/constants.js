// Constants for the Film Finder app

export const API_ENDPOINTS = {
  GENRES: '/api/movies/genres',
  MOVIES: '/api/movies',
  MOVIE_DETAILS: '/api/movies',
  SEARCH: '/api/movies/search',
  POPULAR: '/api/movies/popular',
  TOP_RATED: '/api/movies/top-rated',
}

export const IMAGE_SIZES = {
  BACKDROP: 'w1280',
  POSTER: 'w500',
  PROFILE: 'w185',
  STILL: 'w300',
}

export const ANIMATION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },
  slideIn: {
    initial: { x: -100, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: 100, opacity: 0 },
  },
  scaleIn: {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0.8, opacity: 0 },
  },
}

export const QUERY_KEYS = {
  GENRES: 'genres',
  MOVIES: 'movies',
  MOVIE_DETAILS: 'movie',
  SEARCH: 'search',
  POPULAR: 'popular',
  TOP_RATED: 'top-rated',
}

export const RATING_LABELS = {
  1: 'Terrible',
  2: 'Bad',
  3: 'Poor',
  4: 'Below Average',
  5: 'Average',
  6: 'Above Average',
  7: 'Good',
  8: 'Very Good',
  9: 'Excellent',
  10: 'Outstanding',
}

