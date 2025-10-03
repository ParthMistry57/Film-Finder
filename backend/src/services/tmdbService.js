const axios = require('axios')

const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3'
const TMDB_API_KEY = process.env.TMDB_API_KEY || '53c6d9851cff5a41dc84bc7ab558b7b5'

console.log('TMDB_API_KEY loaded:', TMDB_API_KEY ? 'Yes' : 'No')

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
  timeout: 10000,
})

const tmdbService = {
  async getGenres() {
    try {
      const response = await tmdbApi.get('/genre/movie/list')
      return response.data.genres
    } catch (error) {
      console.error('Error fetching genres from TMDB:', error)
      throw new Error('Failed to fetch genres')
    }
  },

  async getMoviesByGenre(genreId, page = 1) {
    try {
      const response = await tmdbApi.get('/discover/movie', {
        params: {
          with_genres: genreId,
          page,
          sort_by: 'popularity.desc',
          include_adult: false,
        },
      })
      return response.data
    } catch (error) {
      console.error('Error fetching movies by genre from TMDB:', error)
      throw new Error('Failed to fetch movies by genre')
    }
  },

  async getMovieDetails(movieId) {
    try {
      const response = await tmdbApi.get(`/movie/${movieId}`)
      return response.data
    } catch (error) {
      console.error('Error fetching movie details from TMDB:', error)
      throw new Error('Failed to fetch movie details')
    }
  },

  async searchMovies(query, page = 1) {
    try {
      const response = await tmdbApi.get('/search/movie', {
        params: {
          query,
          page,
          include_adult: false,
        },
      })
      return response.data
    } catch (error) {
      console.error('Error searching movies on TMDB:', error)
      throw new Error('Failed to search movies')
    }
  },

  async getPopularMovies(page = 1) {
    try {
      const response = await tmdbApi.get('/movie/popular', {
        params: { page },
      })
      return response.data
    } catch (error) {
      console.error('Error fetching popular movies from TMDB:', error)
      throw new Error('Failed to fetch popular movies')
    }
  },

  async getTopRatedMovies(page = 1) {
    try {
      const response = await tmdbApi.get('/movie/top_rated', {
        params: { page },
      })
      return response.data
    } catch (error) {
      console.error('Error fetching top rated movies from TMDB:', error)
      throw new Error('Failed to fetch top rated movies')
    }
  },
}

module.exports = tmdbService
