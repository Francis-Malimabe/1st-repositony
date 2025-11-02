// Import React hooks
import React, { useState, useEffect } from 'react';

// ReviewForm component - Form to create or edit a review
function ReviewForm({ movie, existingReview, onSubmit, onCancel }) {
  // State for form fields (no userName needed - comes from auth)
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  // If editing existing review, populate form with existing data
  useEffect(() => {
    if (existingReview) {
      setRating(existingReview.rating);
      setReviewText(existingReview.reviewText);
    }
  }, [existingReview]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!reviewText.trim()) {
      alert('Please write a review');
      return;
    }

    // Create review object
    const reviewData = {
      rating: parseInt(rating),
      reviewText: reviewText.trim(),
      movieId: movie.id,
      movieTitle: movie.title,
      moviePoster: movie.poster_path
    };

    // Call onSubmit function passed from parent
    onSubmit(reviewData);
  };

  return (
    <div className="card">
      <div className="card-body">
        <h4 className="card-title mb-4">
          {existingReview ? 'Edit Your Review' : 'Write a Review'}
        </h4>
        
        <form onSubmit={handleSubmit}>
          {/* Rating selector */}
          <div className="mb-3">
            <label htmlFor="rating" className="form-label">
              <i className="bi bi-star me-1"></i>
              Rating
            </label>
            <div className="d-flex align-items-center">
              <input
                type="range"
                className="form-range me-3"
                id="rating"
                min="1"
                max="5"
                step="1"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />
              <span className="badge bg-primary fs-5">{rating}/5</span>
            </div>
            {/* Display star icons */}
            <div className="mt-2">
              {[...Array(5)].map((_, index) => (
                <i 
                  key={index}
                  className={`bi bi-star${index < rating ? '-fill' : ''} text-warning fs-4 me-1`}
                ></i>
              ))}
            </div>
          </div>

          {/* Review text area */}
          <div className="mb-3">
            <label htmlFor="reviewText" className="form-label">
              <i className="bi bi-chat-left-text me-1"></i>
              Your Review
            </label>
            <textarea
              className="form-control"
              id="reviewText"
              rows="5"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Write your review here..."
              required
            ></textarea>
          </div>

          {/* Submit and Cancel buttons */}
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary">
              <i className="bi bi-check-circle me-1"></i>
              {existingReview ? 'Update Review' : 'Submit Review'}
            </button>
            {onCancel && (
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={onCancel}
              >
                <i className="bi bi-x-circle me-1"></i>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ReviewForm;