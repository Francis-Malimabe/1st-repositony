// Import React and components
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ReviewCard from '../components/ReviewCard';
import ReviewForm from '../components/ReviewForm';
import movieService from '../services/movieService';
import reviewService from '../services/reviewService';

// MovieDetails page component - PAGE 2
function MovieDetails() {
  const { id } = useParams(); // Get movie ID from URL
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // Base URL for images
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

  // Fetch movie details and reviews when component loads
  useEffect(() => {
    fetchMovieAndReviews();
  }, [id]);

  // Function to fetch movie details and its reviews
  const fetchMovieAndReviews = async () => {
    try {
      setLoading(true);
      
      // Fetch movie details from TMDB API
      const movieData = await movieService.getMovieDetails(id);
      setMovie(movieData);
      
      // Fetch reviews from Firebase
      const reviewsData = await reviewService.getReviewsByMovie(id);
      setReviews(reviewsData);
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching movie details:', error);
      setLoading(false);
    }
  };

  // Handle write review button click
  const handleWriteReviewClick = () => {
    if (!currentUser) {
      // Redirect to login if not authenticated
      alert('Please login to write a review');
      navigate('/login');
      return;
    }
    setShowReviewForm(!showReviewForm);
  };

  // Handle new review submission
  const handleReviewSubmit = async (reviewData) => {
    try {
      // Add user information to review
      const reviewWithUser = {
        ...reviewData,
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.email
      };
      
      await reviewService.createReview(reviewWithUser);
      setShowReviewForm(false);
      // Refresh reviews
      const updatedReviews = await reviewService.getReviewsByMovie(id);
      setReviews(updatedReviews);
      alert('Review submitted successfully!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // If movie not found
  if (!movie) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">Movie not found</div>
      </div>
    );
  }

  // Calculate average rating from reviews
  const averageRating = reviews.length > 0
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 'N/A';

  return (
    <div className="container mt-4">
      {/* Movie details section */}
      <div className="row mb-4">
        {/* Movie poster */}
        <div className="col-md-4">
          <img
            src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750'}
            alt={movie.title}
            className="img-fluid rounded"
          />
        </div>

        {/* Movie information */}
        <div className="col-md-8">
          <h1>{movie.title}</h1>
          
          <div className="mb-3">
            <span className="badge bg-primary me-2">
              {movie.release_date ? movie.release_date.split('-')[0] : 'N/A'}
            </span>
            <span className="badge bg-warning text-dark me-2">
              <i className="bi bi-star-fill me-1"></i>
              {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'} / 10
            </span>
            {movie.runtime && (
              <span className="badge bg-secondary">
                <i className="bi bi-clock me-1"></i>
                {movie.runtime} min
              </span>
            )}
          </div>

          {/* Genres */}
          {movie.genres && movie.genres.length > 0 && (
            <div className="mb-3">
              <strong>Genres: </strong>
              {movie.genres.map((genre, index) => (
                <span key={genre.id}>
                  {genre.name}
                  {index < movie.genres.length - 1 ? ', ' : ''}
                </span>
              ))}
            </div>
          )}

          {/* Overview */}
          <h5>Overview</h5>
          <p>{movie.overview || 'No overview available.'}</p>

          {/* User reviews summary */}
          <div className="mt-4">
            <h5>User Reviews</h5>
            <p>
              <strong>{reviews.length}</strong> review(s) | 
              Average Rating: <strong>{averageRating}</strong> / 5
            </p>
          </div>

          {/* Write Review button */}
          <button
            className="btn btn-primary"
            onClick={handleWriteReviewClick}
          >
            <i className="bi bi-pencil-square me-2"></i>
            {showReviewForm ? 'Hide Review Form' : 'Write a Review'}
          </button>
          
          {!currentUser && (
            <small className="text-muted ms-2">
              (Login required)
            </small>
          )}
        </div>
      </div>

      {/* Review form (shown when button clicked) */}
      {showReviewForm && currentUser && (
        <div className="row mb-4">
          <div className="col-12">
            <ReviewForm
              movie={movie}
              onSubmit={handleReviewSubmit}
              onCancel={() => setShowReviewForm(false)}
            />
          </div>
        </div>
      )}

      {/* Reviews list */}
      <div className="row">
        <div className="col-12">
          <h3 className="mb-4">Reviews ({reviews.length})</h3>
          
          {reviews.length === 0 ? (
            <div className="alert alert-info">
              <i className="bi bi-info-circle me-2"></i>
              No reviews yet. Be the first to write one!
            </div>
          ) : (
            reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;