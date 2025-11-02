// Import required packages
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

// Create Express app
const app = express();

// Middleware - Allow React app to communicate with this server
app.use(cors());
app.use(express.json());

// Get configuration from .env file
const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = process.env.TMDB_BASE_URL;
const PORT = process.env.PORT || 5000;

// ====== API ROUTES ======

// Route 1: Get popular movies
// Example: http://localhost:5000/api/movies/popular
app.get('/api/movies/popular', async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching popular movies:', error.message);
    res.status(500).json({ error: 'Failed to fetch popular movies' });
  }
});

// Route 2: Get now playing movies
// Example: http://localhost:5000/api/movies/now-playing
app.get('/api/movies/now-playing', async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching now playing movies:', error.message);
    res.status(500).json({ error: 'Failed to fetch now playing movies' });
  }
});

// Route 3: Get top rated movies
// Example: http://localhost:5000/api/movies/top-rated
app.get('/api/movies/top-rated', async (req, res) => {
  try {
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching top rated movies:', error.message);
    res.status(500).json({ error: 'Failed to fetch top rated movies' });
  }
});

// Route 4: Search movies by keyword
// Example: http://localhost:5000/api/movies/search?query=avatar
app.get('/api/movies/search', async (req, res) => {
  try {
    const query = req.query.query;
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    const response = await axios.get(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=en-US&query=${query}&page=1`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error searching movies:', error.message);
    res.status(500).json({ error: 'Failed to search movies' });
  }
});

// Route 5: Get movie details by ID
// Example: http://localhost:5000/api/movies/550
app.get('/api/movies/:id', async (req, res) => {
  try {
    const movieId = req.params.id;
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`
    );
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching movie details:', error.message);
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
});

// Test route to check if server is running
app.get('/', (req, res) => {
  res.json({ message: 'Movie Review API is running!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📽️  Movie API is ready!`);
});