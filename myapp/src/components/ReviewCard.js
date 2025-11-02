// Import React
import React from 'react';

// ReviewCard component - Shows a single review
function ReviewCard({ review, onEdit, onDelete, showActions = false }) {
  
  // Convert Firebase timestamp to readable date
  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Render star icons based on rating
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<i key={i} className="bi bi-star-fill text-warning"></i>);
      } else {
        stars.push(<i key={i} className="bi bi-star text-warning"></i>);
      }
    }
    return stars;
  };

  return (
    <div className="card mb-3 review-card">
      <div className="card-body">
        {/* Review header with user info and rating */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="card-title mb-1">{review.movieTitle}</h5>
            <p className="text-muted mb-1">
              <i className="bi bi-person-circle me-1"></i>
              <strong>{review.userName}</strong>
            </p>
            <p className="text-muted small mb-0">
              <i className="bi bi-calendar me-1"></i>
              {formatDate(review.createdAt)}
            </p>
          </div>
          
          {/* Star rating display */}
          <div className="text-end">
            <div className="mb-1">
              {renderStars(review.rating)}
            </div>
            <span className="badge bg-primary">{review.rating}/5</span>
          </div>
        </div>

        {/* Review text */}
        <p className="card-text mt-3">{review.reviewText}</p>

        {/* Edit and Delete buttons (only shown if showActions is true) */}
        {showActions && (
          <div className="mt-3">
            <button 
              className="btn btn-sm btn-outline-primary me-2"
              onClick={() => onEdit(review)}
            >
              <i className="bi bi-pencil me-1"></i>
              Edit
            </button>
            <button 
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(review.id)}
            >
              <i className="bi bi-trash me-1"></i>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReviewCard;