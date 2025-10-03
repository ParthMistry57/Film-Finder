import React from 'react'
import { useQuery } from 'react-query'
import { motion } from 'framer-motion'
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Grid, 
  Chip, 
  CircularProgress,
  Skeleton
} from '@mui/material'
import { 
  Star, 
  CalendarToday, 
  AccessTime, 
  People 
} from '@mui/icons-material'
import { movieService } from '../services/movieService'
import { getImageUrl, formatRuntime } from '../utils/helpers'


const MovieDetails = ({ movieId }) => {
  const { data: movie, isLoading, error } = useQuery(
    ['movie', movieId],
    () => movieService.getMovieDetails(movieId),
    {
      enabled: !!movieId,
    }
  )

  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Skeleton variant="rectangular" height={600} />
            </Grid>
            <Grid item xs={12} md={8}>
              <Skeleton variant="text" height={60} />
              <Skeleton variant="text" height={40} />
              <Skeleton variant="text" height={200} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    )
  }

  if (error || !movie) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="error">
            Failed to load movie details
          </Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card>
        <CardContent>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box 
                className="movie-card-hover"
                sx={{ 
                  borderRadius: 2,
                  overflow: 'hidden',
                  boxShadow: 3
                }}
              >
                <img
                  src={getImageUrl(movie.poster_path, 'w500')}
                  alt={movie.title}
                  style={{ 
                    width: '100%', 
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </Box>
            </Grid>
            
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Typography variant="h3" component="h1" gutterBottom>
                  {movie.title}
                </Typography>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Star sx={{ color: 'warning.main' }} />
                    <Typography variant="body1">
                      {movie.vote_average?.toFixed(1) || 'N/A'}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CalendarToday sx={{ color: 'text.secondary' }} />
                    <Typography variant="body1">
                      {new Date(movie.release_date).getFullYear()}
                    </Typography>
                  </Box>
                  
                  {movie.runtime && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <AccessTime sx={{ color: 'text.secondary' }} />
                      <Typography variant="body1">
                        {formatRuntime(movie.runtime)}
                      </Typography>
                    </Box>
                  )}
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <People sx={{ color: 'text.secondary' }} />
                    <Typography variant="body1">
                      {movie.vote_count} votes
                    </Typography>
                  </Box>
                </Box>
                
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {movie.overview}
                </Typography>
                
                {movie.genres && movie.genres.length > 0 && (
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      Genres
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {movie.genres.map((genre) => (
                        <Chip
                          key={genre.id}
                          label={genre.name}
                          variant="outlined"
                          size="small"
                        />
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default MovieDetails
