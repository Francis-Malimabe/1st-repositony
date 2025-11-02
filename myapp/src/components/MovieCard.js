// Import React and routing
import React from 'react';
import { Link } from 'react-router-dom';

// MovieCard component - Shows a single movie as a card
function MovieCard({ movie }) {
  // Base URL for movie poster images from TMDB
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
  
  // Placeholder image if movie has no poster
  const posterUrl = movie.poster_path 
    ? `${IMAGE_BASE_URL}${movie.poster_path}` 
    : 'https://via.placeholder.com/500x750?text=No+Image';

  return (
    <div className="col-md-3 col-sm-6 mb-4">
      <div className="card h-100 movie-card">
        {/* Movie poster image */}
        <img 
          src={posterUrl} 
          className="card-img-top" 
          alt={movie.title}
          style={{ height: '400px', objectFit: 'cover' }}
        />
        
        <div className="card-body d-flex flex-column">
          {/* Movie title */}
          <h5 className="card-title">{movie.title}</h5>
          
          {/* Release year */}
          <p className="card-text text-muted">
            <i className="bi bi-calendar me-1"></i>
            {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
          </p>
          
          {/* Rating */}
          <p className="card-text">
            <i className="bi bi-star-fill text-warning me-1"></i>
            <strong>{movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</strong> / 10
          </p>
          
          {/* View details button */}
          <Link 
            to={`/movie/${movie.id}`} 
            className="btn btn-primary mt-auto"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;