// Import React and components
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import ReviewCard from '../components/ReviewCard';
import ReviewForm from '../components/ReviewForm';
import reviewService from '../services/reviewService';

// MyReviews page component - Shows current user's reviews
function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingReview, setEditingReview] = useState(null);
  const { currentUser } = useAuth();

  // Fetch user's reviews when component loads
  useEffect(() => {
    if (currentUser) {
      fetchUserReviews();
    }
  }, [currentUser]);

  // Function to fetch reviews for current user
  const fetchUserReviews = async () => {
    try {
      setLoading(true);
      const data = await reviewService.getReviewsByUserId(currentUser.uid);
      setReviews(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user reviews:', error);
      setLoading(false);
    }
  };

  // Handle edit button click
  const handleEdit = (review) => {
    setEditingReview(review);
  };

  // Handle review update
  const handleUpdateReview = async (reviewData) => {
    try {
      await reviewService.updateReview(editingReview.id, reviewData);
      setEditingReview(null);
      fetchUserReviews(); // Refresh reviews
      alert('Review updated successfully!');
    } catch (error) {
      console.error('Error updating review:', error);
      alert('Failed to update review. Please try again.');
    }
  };

  // Handle delete button click
  const handleDelete = async (reviewId) => {
    // Confirm before deleting
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewService.deleteReview(reviewId);
        fetchUserReviews(); // Refresh reviews
        alert('Review deleted successfully!');
      } catch (error) {
        console.error('Error deleting review:', error);
        alert('Failed to delete review. Please try again.');
      }
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        <i className="bi bi-person-circle me-2"></i>
        My Reviews
      </h1>

      {/* User info card */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            <i className="bi bi-person-badge me-2"></i>
            Logged in as: <strong>{currentUser?.displayName || currentUser?.email}</strong>
          </h5>
          <p className="card-text text-muted mb-0">
            You have {reviews.length} review(s)
          </p>
        </div>
      </div>

      {/* Show edit form if editing a review */}
      {editingReview && (
        <div className="mb-4">
          <ReviewForm
            movie={{
              id: editingReview.movieId,
              title: editingReview.movieTitle,
              poster_path: editingReview.moviePoster
            }}
            existingReview={editingReview}
            onSubmit={handleUpdateReview}
            onCancel={() => setEditingReview(null)}
          />
        </div>
      )}

      {/* Loading state */}
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Show reviews */}
      {!loading && (
        <>
          {reviews.length === 0 ? (
            <div className="alert alert-info">
              <i className="bi bi-info-circle me-2"></i>
              You haven't written any reviews yet. Browse movies and start reviewing!
            </div>
          ) : (
            <div>
              <h3 className="mb-3">Your Reviews ({reviews.length})</h3>
              {reviews.map((review) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  showActions={true}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyReviews;