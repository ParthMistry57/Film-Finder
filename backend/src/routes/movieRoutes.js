const express = require('express')
const movieController = require('../controllers/movieController')

const router = express.Router()

// GET /api/movies/genres - Get all movie genres
router.get('/genres', movieController.getGenres)

// GET /api/movies - Get movies by genre
router.get('/', movieController.getMovies)

// GET /api/movies/popular - Get popular movies
router.get('/popular', movieController.getPopularMovies)

// GET /api/movies/top-rated - Get top rated movies
router.get('/top-rated', movieController.getTopRatedMovies)

// GET /api/movies/search - Search movies
router.get('/search', movieController.searchMovies)

// GET /api/movies/:id - Get movie details by ID
router.get('/:id', movieController.getMovieDetails)

module.exports = router

