import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

export const movieService = {
  async getGenres() {
    const response = await api.get('/movies/genres')
    return response.data.genres
  },

  async getMovies(genreId, page = 1) {
    const response = await api.get('/movies', {
      params: { genre: genreId, page }
    })
    return response.data.results
  },

  async getMovieDetails(movieId) {
    const response = await api.get(`/movies/${movieId}`)
    return response.data
  },

  async searchMovies(query, page = 1) {
    const response = await api.get('/movies/search', {
      params: { query, page }
    })
    return response.data.results
  },

  async getPopularMovies(page = 1) {
    const response = await api.get('/movies/popular', {
      params: { page }
    })
    return response.data.results
  },

  async getTopRatedMovies(page = 1) {
    const response = await api.get('/movies/top-rated', {
      params: { page }
    })
    return response.data.results
  },
}
