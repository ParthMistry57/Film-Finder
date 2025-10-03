import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Container, 
  Typography, 
  Box, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  IconButton,
  Chip,
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress
} from '@mui/material'
import { 
  ArrowBack, 
  Delete, 
  Favorite, 
  Star, 
  CalendarToday,
  Visibility,
  ClearAll
} from '@mui/icons-material'
import { useSnackbar } from 'notistack'
import { favoritesService } from '../services/favoritesService'
import { getImageUrl, formatDate } from '../utils/helpers'
import Header from '../components/Header'

const FavoritesPage = () => {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteDialog, setDeleteDialog] = useState({ open: false, movie: null })
  const [clearDialog, setClearDialog] = useState({ open: false })

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = () => {
    setLoading(true)
    try {
      const favs = favoritesService.getFavorites()
      setFavorites(favs)
    } catch (error) {
      console.error('Error loading favorites:', error)
      enqueueSnackbar('Error loading favorites', { 
        variant: 'error',
        autoHideDuration: 2000 
      })
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveFavorite = (movie) => {
    setDeleteDialog({ open: true, movie })
  }

  const confirmRemove = () => {
    if (deleteDialog.movie) {
      const success = favoritesService.removeFromFavorites(deleteDialog.movie.id)
      if (success) {
        setFavorites(prev => prev.filter(fav => fav.id !== deleteDialog.movie.id))
        enqueueSnackbar('Removed from favorites', { 
          variant: 'success',
          autoHideDuration: 1500 
        })
      } else {
        enqueueSnackbar('Error removing from favorites', { 
          variant: 'error',
          autoHideDuration: 2000 
        })
      }
    }
    setDeleteDialog({ open: false, movie: null })
  }

  const handleClearAll = () => {
    setClearDialog({ open: true })
  }

  const confirmClearAll = () => {
    const success = favoritesService.clearFavorites()
    if (success) {
      setFavorites([])
      enqueueSnackbar('All favorites cleared', { 
        variant: 'success',
        autoHideDuration: 1500 
      })
    } else {
      enqueueSnackbar('Error clearing favorites', { 
        variant: 'error',
        autoHideDuration: 2000 
      })
    }
    setClearDialog({ open: false })
  }

  const handleViewMovie = (movieId) => {
    navigate(`/movie/${movieId}`)
  }

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress size={60} />
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate('/')}
                variant="outlined"
              >
                Back to Home
              </Button>
              <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
                My Favorites ❤️
              </Typography>
            </Box>
            
            {favorites.length > 0 && (
              <Button
                startIcon={<ClearAll />}
                onClick={handleClearAll}
                variant="outlined"
                color="error"
                size="small"
              >
                Clear All
              </Button>
            )}
          </Box>

          {/* Favorites Count */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" color="text.secondary">
              {favorites.length === 0 
                ? "No favorites yet. Start liking movies to build your collection!" 
                : `${favorites.length} favorite${favorites.length === 1 ? '' : 's'}`
              }
            </Typography>
          </Box>

          {/* Empty State */}
          {favorites.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Card sx={{ textAlign: 'center', py: 6 }}>
                <CardContent>
                  <Favorite sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                  <Typography variant="h5" gutterBottom>
                    No Favorites Yet
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Start discovering movies and click the heart button to add them to your favorites!
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                    startIcon={<Star />}
                    size="large"
                  >
                    Discover Movies
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Favorites Grid */}
          {favorites.length > 0 && (
            <Grid container spacing={3}>
              <AnimatePresence>
                {favorites.map((movie, index) => (
                  <Grid item xs={12} sm={6} md={4} key={movie.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Card 
                        sx={{ 
                          height: '100%', 
                          display: 'flex', 
                          flexDirection: 'column',
                          transition: 'transform 0.2s ease-in-out',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: 6
                          }
                        }}
                      >
                        <CardMedia
                          component="img"
                          height="300"
                          image={getImageUrl(movie.poster_path, 'w500')}
                          alt={movie.title}
                          sx={{ objectFit: 'cover' }}
                        />
                        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                          <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                            {movie.title}
                          </Typography>
                          
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <Rating 
                              value={movie.vote_average / 2} 
                              precision={0.5} 
                              readOnly 
                              size="small"
                              emptyIcon={<Star style={{ opacity: 0.55 }} fontSize="inherit" />}
                            />
                            <Typography variant="body2" color="text.secondary">
                              ({movie.vote_average?.toFixed(1) || 'N/A'})
                            </Typography>
                          </Box>

                          <Chip 
                            label={new Date(movie.release_date).getFullYear()} 
                            size="small" 
                            sx={{ mb: 2, alignSelf: 'flex-start' }} 
                          />

                          <Typography 
                            variant="body2" 
                            color="text.secondary" 
                            sx={{ 
                              flexGrow: 1,
                              display: '-webkit-box',
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden'
                            }}
                          >
                            {movie.overview || 'No overview available.'}
                          </Typography>

                          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                            <Button
                              variant="outlined"
                              size="small"
                              startIcon={<Visibility />}
                              onClick={() => handleViewMovie(movie.id)}
                              sx={{ flex: 1 }}
                            >
                              View Details
                            </Button>
                            <IconButton
                              color="error"
                              onClick={() => handleRemoveFavorite(movie)}
                              size="small"
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </AnimatePresence>
            </Grid>
          )}
        </motion.div>
      </Container>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, movie: null })}>
        <DialogTitle>Remove from Favorites</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove "{deleteDialog.movie?.title}" from your favorites?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, movie: null })}>
            Cancel
          </Button>
          <Button onClick={confirmRemove} color="error" variant="contained">
            Remove
          </Button>
        </DialogActions>
      </Dialog>

      {/* Clear All Confirmation Dialog */}
      <Dialog open={clearDialog.open} onClose={() => setClearDialog({ open: false })}>
        <DialogTitle>Clear All Favorites</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove all movies from your favorites? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setClearDialog({ open: false })}>
            Cancel
          </Button>
          <Button onClick={confirmClearAll} color="error" variant="contained">
            Clear All
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default FavoritesPage
