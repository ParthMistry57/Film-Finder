import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useQuery } from 'react-query'
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Grid, 
  Button, 
  IconButton,
  CircularProgress,
  Chip,
  Rating
} from '@mui/material'
import { 
  Favorite, 
  Close, 
  Refresh,
  Star
} from '@mui/icons-material'
import { useSnackbar } from 'notistack'
import { movieService } from '../services/movieService'
import { favoritesService } from '../services/favoritesService'
import { getImageUrl } from '../utils/helpers'


const MovieDisplay = ({ selectedGenre }) => {
  const [currentMovie, setCurrentMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const { enqueueSnackbar } = useSnackbar()

  const { data: movies, refetch } = useQuery(
    ['movies', selectedGenre],
    () => movieService.getMovies(selectedGenre),
    {
      enabled: !!selectedGenre,
      onSuccess: (data) => {
        if (data && data.length > 0) {
          const randomMovie = data[Math.floor(Math.random() * data.length)]
          setCurrentMovie(randomMovie)
        }
      }
    }
  )

  const handleLike = () => {
    if (currentMovie) {
      const success = favoritesService.addToFavorites(currentMovie)
      if (success) {
        enqueueSnackbar('Added to favorites! ❤️', { 
          variant: 'success',
          autoHideDuration: 1500 
        })
      } else {
        enqueueSnackbar('Already in favorites! ❤️', { 
          variant: 'info',
          autoHideDuration: 1500 
        })
      }
    }
    showNextMovie()
  }

  const handleDislike = () => {
    enqueueSnackbar('Not your type, got it! 👎', { 
      variant: 'error',
      autoHideDuration: 1500 
    })
    showNextMovie()
  }

  const showNextMovie = () => {
    if (movies && movies.length > 0) {
      const randomMovie = movies[Math.floor(Math.random() * movies.length)]
      setCurrentMovie(randomMovie)
    }
  }

  const handleRefresh = () => {
    setIsLoading(true)
    refetch().finally(() => setIsLoading(false))
  }

  if (!selectedGenre) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary">
              Select a genre above to start discovering movies!
            </Typography>
          </CardContent>
        </Card>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <Card>
        <CardContent>
          <AnimatePresence mode="wait">
            {currentMovie ? (
              <motion.div
                key={currentMovie.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                  <Typography variant="h5" component="h3">
                    Your Random Pick
                  </Typography>
                  <IconButton
                    onClick={handleRefresh}
                    disabled={isLoading}
                    color="inherit"
                  >
                    {isLoading ? <CircularProgress size={20} /> : <Refresh />}
                  </IconButton>
                </Box>

                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <Box 
                      className="movie-card-hover"
                      sx={{ 
                        borderRadius: 2,
                        overflow: 'hidden',
                        boxShadow: 3
                      }}
                    >
                      <img
                        src={getImageUrl(currentMovie.poster_path, 'w500')}
                        alt={currentMovie.title}
                        style={{ 
                          width: '100%', 
                          height: '400px', 
                          objectFit: 'cover' 
                        }}
                      />
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Typography variant="h4" component="h2" gutterBottom>
                        {currentMovie.title}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                        <Chip 
                          label={new Date(currentMovie.release_date).getFullYear()} 
                          variant="outlined" 
                          size="small"
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Star sx={{ color: 'warning.main', fontSize: 20 }} />
                          <Typography variant="body2">
                            {currentMovie.vote_average?.toFixed(1) || 'N/A'}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {currentMovie.overview || 'No overview available.'}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{ flex: 1 }}
                        >
                          <Button
                            variant="contained"
                            color="primary"
                            fullWidth
                            onClick={handleLike}
                            startIcon={<Favorite />}
                            size="large"
                          >
                            Like
                          </Button>
                        </motion.div>
                        
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          style={{ flex: 1 }}
                        >
                          <Button
                            variant="contained"
                            color="error"
                            fullWidth
                            onClick={handleDislike}
                            startIcon={<Close />}
                            size="large"
                          >
                            Dislike
                          </Button>
                        </motion.div>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <CircularProgress size={40} />
                  <Typography variant="body1" sx={{ mt: 2 }}>
                    Finding your perfect movie...
                  </Typography>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default MovieDisplay
