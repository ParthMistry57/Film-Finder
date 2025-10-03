const tmdbService = require('../services/tmdbService')

const movieController = {
  async getGenres(req, res) {
    try {
      const genres = await tmdbService.getGenres()
      return res.json({ genres })
    } catch (error) {
      console.error('Error in getGenres controller:', error)
      return res.status(500).json({ 
        error: 'Failed to fetch genres',
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  },

  async getMovies(req, res) {
    try {
      const { genre, page = 1 } = req.query
      
      if (!genre) {
        return res.status(400).json({ 
          error: 'Genre parameter is required' 
        })
      }

      const movies = await tmdbService.getMoviesByGenre(genre, Number(page))
      return res.json(movies)
    } catch (error) {
      console.error('Error in getMovies controller:', error)
      return res.status(500).json({ 
        error: 'Failed to fetch movies',
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  },

  async getMovieDetails(req, res) {
    try {
      const { id } = req.params
      
      if (!id) {
        return res.status(400).json({ 
          error: 'Movie ID is required' 
        })
      }

      const movie = await tmdbService.getMovieDetails(id)
      return res.json(movie)
    } catch (error) {
      console.error('Error in getMovieDetails controller:', error)
      return res.status(500).json({ 
        error: 'Failed to fetch movie details',
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  },

  async searchMovies(req, res) {
    try {
      const { query, page = 1 } = req.query
      
      if (!query) {
        return res.status(400).json({ 
          error: 'Search query is required' 
        })
      }

      const movies = await tmdbService.searchMovies(query, Number(page))
      return res.json(movies)
    } catch (error) {
      console.error('Error in searchMovies controller:', error)
      return res.status(500).json({ 
        error: 'Failed to search movies',
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  },

  async getPopularMovies(req, res) {
    try {
      const { page = 1 } = req.query
      const movies = await tmdbService.getPopularMovies(Number(page))
      return res.json(movies)
    } catch (error) {
      console.error('Error in getPopularMovies controller:', error)
      return res.status(500).json({ 
        error: 'Failed to fetch popular movies',
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  },

  async getTopRatedMovies(req, res) {
    try {
      const { page = 1 } = req.query
      const movies = await tmdbService.getTopRatedMovies(Number(page))
      return res.json(movies)
    } catch (error) {
      console.error('Error in getTopRatedMovies controller:', error)
      return res.status(500).json({ 
        error: 'Failed to fetch top rated movies',
        message: error instanceof Error ? error.message : 'Unknown error'
      })
    }
  },
}

module.exports = movieController

