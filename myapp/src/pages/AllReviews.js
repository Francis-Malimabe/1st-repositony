// Import React and components
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ReviewCard from '../components/ReviewCard';
import reviewService from '../services/reviewService';

// AllReviews page component - PAGE 4
function AllReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all reviews when component loads
  useEffect(() => {
    fetchAllReviews();
  }, []);

  // Function to fetch all reviews from Firebase
  const fetchAllReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await reviewService.getAllReviews();
      setReviews(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load reviews. Please try again later.');
      setLoading(false);
      console.error('Error fetching reviews:', err);
    }
  };

  // Calculate statistics
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews).toFixed(1)
    : 0;
  const uniqueMovies = new Set(reviews.map(r => r.movieId)).size;

  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        <i className="bi bi-chat-left-text me-2"></i>
        All Reviews
      </h1>

      {/* Statistics cards */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h3 className="text-primary">{totalReviews}</h3>
              <p className="mb-0">Total Reviews</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h3 className="text-warning">{averageRating}/5</h3>
              <p className="mb-0">Average Rating</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center">
            <div className="card-body">
              <h3 className="text-success">{uniqueMovies}</h3>
              <p className="mb-0">Movies Reviewed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading reviews...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="alert alert-danger" role="alert">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {/* No reviews found */}
      {!loading && !error && reviews.length === 0 && (
        <div className="alert alert-info" role="alert">
          <i className="bi bi-info-circle me-2"></i>
          No reviews yet. Be the first to write one!
        </div>
      )}

      {/* Display all reviews */}
      {!loading && !error && reviews.length > 0 && (
        <div>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3>Latest Reviews ({reviews.length})</h3>
            <Link to="/" className="btn btn-outline-primary">
              <i className="bi bi-film me-1"></i>
              Browse Movies
            </Link>
          </div>

          {reviews.map((review) => (
            <div key={review.id} className="mb-3">
              <ReviewCard review={review} />
              {/* Link to movie details page */}
              <Link 
                to={`/movie/${review.movieId}`}
                className="btn btn-sm btn-outline-secondary ms-3"
              >
                <i className="bi bi-arrow-right me-1"></i>
                View Movie
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllReviews;