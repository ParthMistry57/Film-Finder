import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Box, 
  IconButton,
  Badge,
  useTheme,
  useMediaQuery
} from '@mui/material'
import { Movie, Menu, Favorite } from '@mui/icons-material'
import { favoritesService } from '../services/favoritesService'

const Header = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const navigate = useNavigate()
  const location = useLocation()
  const [favoritesCount, setFavoritesCount] = useState(0)

  useEffect(() => {
    // Load favorites count
    const count = favoritesService.getFavoritesCount()
    setFavoritesCount(count)

    // Listen for storage changes (when favorites are added/removed in other tabs)
    const handleStorageChange = () => {
      const count = favoritesService.getFavoritesCount()
      setFavoritesCount(count)
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleNavigate = (path) => {
    navigate(path)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AppBar 
        position="static" 
        sx={{ 
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: 'none'
        }}
      >
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Movie sx={{ color: 'primary.main', fontSize: 32 }} />
            <Typography 
              variant="h5" 
              component="h1" 
              className="gradient-text"
              sx={{ 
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
              Film Finder
            </Typography>
          </Box>
          
          <Box sx={{ flexGrow: 1 }} />
          
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
              <Typography 
                onClick={() => handleNavigate('/')}
                sx={{ 
                  color: location.pathname === '/' ? 'primary.main' : 'text.secondary',
                  cursor: 'pointer',
                  '&:hover': { color: 'primary.main' },
                  transition: 'color 0.3s ease',
                  fontWeight: location.pathname === '/' ? 600 : 400
                }}
              >
                Home
              </Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  onClick={() => handleNavigate('/favorites')}
                  sx={{ 
                    color: location.pathname === '/favorites' ? 'primary.main' : 'text.secondary',
                    '&:hover': { color: 'primary.main' }
                  }}
                >
                  <Badge badgeContent={favoritesCount} color="error">
                    <Favorite />
                  </Badge>
                </IconButton>
                <Typography 
                  onClick={() => handleNavigate('/favorites')}
                  sx={{ 
                    color: location.pathname === '/favorites' ? 'primary.main' : 'text.secondary',
                    cursor: 'pointer',
                    '&:hover': { color: 'primary.main' },
                    transition: 'color 0.3s ease',
                    fontWeight: location.pathname === '/favorites' ? 600 : 400
                  }}
                >
                  Favorites
                </Typography>
              </Box>
            </Box>
          )}
          
          {isMobile && (
            <IconButton color="inherit">
              <Menu />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>
    </motion.div>
  )
}

export default Header
