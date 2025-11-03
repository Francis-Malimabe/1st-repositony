// Import axios for making HTTP requests
import axios from 'axios';

// Get backend API URL from environment variable
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

console.log('🔗 API URL configured:', API_URL); // Debug log

// Service object with all movie-related functions
const movieService = {
  
  // Function to get popular movies
  getPopularMovies: async () => {
    try {
      console.log('📡 Fetching popular movies from:', `${API_URL}/movies/popular`);
      const response = await axios.get(`${API_URL}/movies/popular`);
      console.log('✅ Popular movies received:', response.data.results?.length, 'movies');
      return response.data.results; // Return array of movies
    } catch (error) {
      console.error('❌ Error fetching popular movies:', error);
      console.error('Error details:', error.response?.data || error.message);
      throw error;
    }
  },

  // Function to get now playing movies
  getNowPlayingMovies: async () => {
    try {
      console.log('📡 Fetching now playing movies from:', `${API_URL}/movies/now-playing`);
      const response = await axios.get(`${API_URL}/movies/now-playing`);
      console.log('✅ Now playing movies received:', response.data.results?.length, 'movies');
      return response.data.results;
    } catch (error) {
      console.error('❌ Error fetching now playing movies:', error);
      console.error('Error details:', error.response?.data || error.message);
      throw error;
    }
  },

  // Function to get top rated movies
  getTopRatedMovies: async () => {
    try {
      console.log('📡 Fetching top rated movies from:', `${API_URL}/movies/top-rated`);
      const response = await axios.get(`${API_URL}/movies/top-rated`);
      console.log('✅ Top rated movies received:', response.data.results?.length, 'movies');
      return response.data.results;
    } catch (error) {
      console.error('❌ Error fetching top rated movies:', error);
      console.error('Error details:', error.response?.data || error.message);
      throw error;
    }
  },

  // Function to search movies by keyword
  searchMovies: async (query) => {
    try {
      console.log('📡 Searching movies with query:', query);
      const response = await axios.get(`${API_URL}/movies/search?query=${query}`);
      console.log('✅ Search results received:', response.data.results?.length, 'movies');
      return response.data.results;
    } catch (error) {
      console.error('❌ Error searching movies:', error);
      console.error('Error details:', error.response?.data || error.message);
      throw error;
    }
  },

  // Function to get details of a specific movie by ID
  getMovieDetails: async (movieId) => {
    try {
      console.log('📡 Fetching movie details for ID:', movieId);
      const response = await axios.get(`${API_URL}/movies/${movieId}`);
      console.log('✅ Movie details received:', response.data.title);
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching movie details:', error);
      console.error('Error details:', error.response?.data || error.message);
      throw error;
    }
  }
};

// Export the service to use in components
export default movieService;