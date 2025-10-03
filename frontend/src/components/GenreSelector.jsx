import React from 'react'
import { motion } from 'framer-motion'
import { useQuery } from 'react-query'
import { 
  Card, 
  CardContent, 
  Typography, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Box,
  CircularProgress
} from '@mui/material'
import { movieService } from '../services/movieService'

const GenreSelector = ({ selectedGenre, onGenreChange }) => {
  const { data: genres, isLoading } = useQuery(
    'genres',
    movieService.getGenres,
    {
      staleTime: 10 * 60 * 1000, // 10 minutes
    }
  )

  const handleGenreChange = (event) => {
    onGenreChange(event.target.value)
  }

  if (isLoading) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <CircularProgress />
          <Typography variant="body1" sx={{ mt: 2 }}>
            Loading genres...
          </Typography>
        </CardContent>
      </Card>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h4" component="h2" gutterBottom>
            Choose Your Genre
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, maxWidth: 400, mx: 'auto' }}>
            <FormControl fullWidth>
              <InputLabel>Select a genre...</InputLabel>
              <Select
                value={selectedGenre}
                onChange={handleGenreChange}
                label="Select a genre..."
              >
                {genres?.map((genre) => (
                  <MenuItem key={genre.id} value={genre.id}>
                    {genre.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            {selectedGenre && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Typography variant="body2" color="success.main" sx={{ textAlign: 'center' }}>
                  ✓ Genre selected! Movies are loading below...
                </Typography>
              </motion.div>
            )}
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default GenreSelector
