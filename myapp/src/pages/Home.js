// Import React and components
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import movieService from '../services/movieService';

// Home page component - PAGE 1
function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();

  // Get category and search query from URL
  const category = searchParams.get('category');
  const searchQuery = searchParams.get('search');

  // Fetch movies when component loads or when category/search changes
  useEffect(() => {
    fetchMovies();
  }, [category, searchQuery]);

  // Function to fetch movies based on category or search
  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let data;
      
      // If there's a search query, search for movies
      if (searchQuery) {
        data = await movieService.searchMovies(searchQuery);
      } 
      // Otherwise fetch by category
      else if (category === 'now-playing') {
        data = await movieService.getNowPlayingMovies();
      } else if (category === 'top-rated') {
        data = await movieService.getTopRatedMovies();
      } else {
        // Default: fetch popular movies
        data = await movieService.getPopularMovies();
      }
      
      setMovies(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load movies. Please try again later.');
      setLoading(false);
      console.error('Error fetching movies:', err);
    }
  };

  // Determine page title based on category or search
  const getTitle = () => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (category === 'now-playing') return 'Now Playing Movies';
    if (category === 'top-rated') return 'Top Rated Movies';
    return 'Popular Movies';
  };

  return (
    <div className="container mt-4">
      {/* Page title */}
      <h1 className="mb-4">{getTitle()}</h1>

      {/* Loading state */}
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading movies...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="alert alert-danger" role="alert">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {/* No movies found */}
      {!loading && !error && movies.length === 0 && (
        <div className="alert alert-info" role="alert">
          <i className="bi bi-info-circle me-2"></i>
          No movies found.
        </div>
      )}

      {/* Display movies in grid */}
      {!loading && !error && movies.length > 0 && (
        <div className="row">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;