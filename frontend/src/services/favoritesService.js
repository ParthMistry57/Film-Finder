// frontend/src/services/favoritesService.js

const FAVORITES_KEY = 'film-finder-favorites'

export const favoritesService = {
  // Get all favorites from localStorage
  getFavorites() {
    try {
      const favorites = localStorage.getItem(FAVORITES_KEY)
      return favorites ? JSON.parse(favorites) : []
    } catch (error) {
      console.error('Error getting favorites:', error)
      return []
    }
  },

  // Add a movie to favorites
  addToFavorites(movie) {
    try {
      const favorites = this.getFavorites()
      const isAlreadyFavorite = favorites.some(fav => fav.id === movie.id)
      
      if (!isAlreadyFavorite) {
        const newFavorites = [...favorites, { ...movie, addedAt: new Date().toISOString() }]
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites))
        return true
      }
      return false
    } catch (error) {
      console.error('Error adding to favorites:', error)
      return false
    }
  },

  // Remove a movie from favorites
  removeFromFavorites(movieId) {
    try {
      const favorites = this.getFavorites()
      const newFavorites = favorites.filter(fav => fav.id !== movieId)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites))
      return true
    } catch (error) {
      console.error('Error removing from favorites:', error)
      return false
    }
  },

  // Check if a movie is in favorites
  isFavorite(movieId) {
    const favorites = this.getFavorites()
    return favorites.some(fav => fav.id === movieId)
  },

  // Clear all favorites
  clearFavorites() {
    try {
      localStorage.removeItem(FAVORITES_KEY)
      return true
    } catch (error) {
      console.error('Error clearing favorites:', error)
      return false
    }
  },

  // Get favorites count
  getFavoritesCount() {
    return this.getFavorites().length
  }
}
