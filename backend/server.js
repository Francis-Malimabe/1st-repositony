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
const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const PORT = process.env.PORT || 5000;

// Check if API key exists
if (!TMDB_API_KEY) {
  console.error('❌ ERROR: TMDB_API_KEY is not set in .env file!');
  process.exit(1);
}

// ====== API ROUTES ======

// Test route to check if server is running
app.get('/', (req, res) => {
  res.json({ 
    message: 'Movie Review API is running!',
    status: 'OK',
    timestamp: new Date().toISOString()
  });
});

// Route 1: Get popular movies
// Example: http://localhost:5000/api/movies/popular
app.get('/api/movies/popular', async (req, res) => {
  try {
    console.log('📡 Fetching popular movies...');
    
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/popular`,
      {
        params: {
          api_key: TMDB_API_KEY,
          language: 'en-US',
          page: 1
        }
      }
    );
    
    console.log('✅ Popular movies fetched successfully');
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching popular movies:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch popular movies',
      details: error.message 
    });
  }
});

// Route 2: Get now playing movies
// Example: http://localhost:5000/api/movies/now-playing
app.get('/api/movies/now-playing', async (req, res) => {
  try {
    console.log('📡 Fetching now playing movies...');
    
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/now_playing`,
      {
        params: {
          api_key: TMDB_API_KEY,
          language: 'en-US',
          page: 1
        }
      }
    );
    
    console.log('✅ Now playing movies fetched successfully');
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching now playing movies:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch now playing movies',
      details: error.message 
    });
  }
});

// Route 3: Get top rated movies
// Example: http://localhost:5000/api/movies/top-rated
app.get('/api/movies/top-rated', async (req, res) => {
  try {
    console.log('📡 Fetching top rated movies...');
    
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/top_rated`,
      {
        params: {
          api_key: TMDB_API_KEY,
          language: 'en-US',
          page: 1
        }
      }
    );
    
    console.log('✅ Top rated movies fetched successfully');
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching top rated movies:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch top rated movies',
      details: error.message 
    });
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
    
    console.log(`📡 Searching for movies: "${query}"...`);
    
    const response = await axios.get(
      `${TMDB_BASE_URL}/search/movie`,
      {
        params: {
          api_key: TMDB_API_KEY,
          language: 'en-US',
          query: query,
          page: 1
        }
      }
    );
    
    console.log(`✅ Search results for "${query}" fetched successfully`);
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error searching movies:', error.message);
    res.status(500).json({ 
      error: 'Failed to search movies',
      details: error.message 
    });
  }
});

// Route 5: Get movie details by ID
// Example: http://localhost:5000/api/movies/550
app.get('/api/movies/:id', async (req, res) => {
  try {
    const movieId = req.params.id;
    
    console.log(`📡 Fetching movie details for ID: ${movieId}...`);
    
    const response = await axios.get(
      `${TMDB_BASE_URL}/movie/${movieId}`,
      {
        params: {
          api_key: TMDB_API_KEY,
          language: 'en-US'
        }
      }
    );
    
    console.log(`✅ Movie details for ID ${movieId} fetched successfully`);
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching movie details:', error.message);
    
    if (error.response && error.response.status === 404) {
      res.status(404).json({ 
        error: 'Movie not found',
        details: error.message 
      });
    } else {
      res.status(500).json({ 
        error: 'Failed to fetch movie details',
        details: error.message 
      });
    }
  }
});

// Start the server
app.listen(PORT, () => {
  console.log('=================================');
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📽️  Movie API is ready!`);
  console.log(`🔑 TMDB API Key: ${TMDB_API_KEY ? '✅ Configured' : '❌ Missing'}`);
  console.log('=================================');
  console.log('\n📡 Available endpoints:');
  console.log(`  GET http://localhost:${PORT}/api/movies/popular`);
  console.log(`  GET http://localhost:${PORT}/api/movies/now-playing`);
  console.log(`  GET http://localhost:${PORT}/api/movies/top-rated`);
  console.log(`  GET http://localhost:${PORT}/api/movies/search?query=avatar`);
  console.log(`  GET http://localhost:${PORT}/api/movies/:id`);
  console.log('\n');
});