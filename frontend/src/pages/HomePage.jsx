import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Container, Typography, Box } from '@mui/material'
import GenreSelector from '../components/GenreSelector'
import MovieDisplay from '../components/MovieDisplay'
import Header from '../components/Header'

const HomePage = () => {
  const [selectedGenre, setSelectedGenre] = useState('')

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography 
              variant="h1" 
              className="gradient-text"
              sx={{ 
                mb: 2,
                fontSize: { xs: '3rem', md: '4.5rem' },
                fontWeight: 700,
                background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)',
                backgroundSize: '300% 300%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'gradient 3s ease infinite',
                '@keyframes gradient': {
                  '0%': { backgroundPosition: '0% 50%' },
                  '50%': { backgroundPosition: '100% 50%' },
                  '100%': { backgroundPosition: '0% 50%' },
                }
              }}
            >
              Film Finder 🍿
            </Typography>
            <Typography 
              variant="h5" 
              color="text.secondary"
              sx={{ 
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6
              }}
            >
              Discover amazing movies by genre. Get random recommendations and find your next favorite film!
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <GenreSelector 
              selectedGenre={selectedGenre} 
              onGenreChange={setSelectedGenre} 
            />
            <MovieDisplay selectedGenre={selectedGenre} />
          </Box>
        </motion.div>
      </Container>
    </Box>
  )
}

export default HomePage
