// Import axios for making HTTP requests
import axios from 'axios';

// Get backend API URL from environment variable
const API_URL = process.env.REACT_APP_API_URL;

// Service object with all movie-related functions
const movieService = {
  
  // Function to get popular movies
  getPopularMovies: async () => {
    try {
      const response = await axios.get(`${API_URL}/movies/popular`);
      return response.data.results; // Return array of movies
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      throw error;
    }
  },

  // Function to get now playing movies
  getNowPlayingMovies: async () => {
    try {
      const response = await axios.get(`${API_URL}/movies/now-playing`);
      return response.data.results;
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      throw error;
    }
  },

  // Function to get top rated movies
  getTopRatedMovies: async () => {
    try {
      const response = await axios.get(`${API_URL}/movies/top-rated`);
      return response.data.results;
    } catch (error) {
      console.error('Error fetching top rated movies:', error);
      throw error;
    }
  },

  // Function to search movies by keyword
  searchMovies: async (query) => {
    try {
      const response = await axios.get(`${API_URL}/movies/search?query=${query}`);
      return response.data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      throw error;
    }
  },

  // Function to get details of a specific movie by ID
  getMovieDetails: async (movieId) => {
    try {
      const response = await axios.get(`${API_URL}/movies/${movieId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      throw error;
    }
  }
};

// Export the service to use in components
export default movieService;