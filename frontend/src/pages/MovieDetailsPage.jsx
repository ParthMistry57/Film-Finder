import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container, Button, Box } from '@mui/material'
import { ArrowBack } from '@mui/icons-material'
import MovieDetails from '../components/MovieDetails'
import Header from '../components/Header'

const MovieDetailsPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Header />
      
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/')}
            sx={{ 
              mb: 4,
              color: 'text.secondary',
              '&:hover': { color: 'text.primary' }
            }}
          >
            Back to Home
          </Button>

          {id && <MovieDetails movieId={id} />}
        </motion.div>
      </Container>
    </Box>
  )
}

export default MovieDetailsPage
