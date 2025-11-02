// Import Firestore functions
import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc,
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';

// Name of the collection in Firestore
const REVIEWS_COLLECTION = 'reviews';

// Service object with all review-related functions
const reviewService = {
  
  // CREATE: Add a new review to Firebase
  createReview: async (reviewData) => {
    try {
      const review = {
        ...reviewData,
        createdAt: Timestamp.now(), // Add timestamp
        updatedAt: Timestamp.now()
      };
      const docRef = await addDoc(collection(db, REVIEWS_COLLECTION), review);
      return { id: docRef.id, ...review }; // Return review with ID
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  },

  // READ: Get all reviews from Firebase
  getAllReviews: async () => {
    try {
      const q = query(
        collection(db, REVIEWS_COLLECTION),
        orderBy('createdAt', 'desc') // Sort by newest first
      );
      const querySnapshot = await getDocs(q);
      const reviews = [];
      querySnapshot.forEach((doc) => {
        reviews.push({ id: doc.id, ...doc.data() });
      });
      return reviews;
    } catch (error) {
      console.error('Error getting all reviews:', error);
      throw error;
    }
  },

  // READ: Get reviews for a specific movie
  getReviewsByMovie: async (movieId) => {
    try {
      const q = query(
        collection(db, REVIEWS_COLLECTION),
        where('movieId', '==', movieId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const reviews = [];
      querySnapshot.forEach((doc) => {
        reviews.push({ id: doc.id, ...doc.data() });
      });
      return reviews;
    } catch (error) {
      console.error('Error getting reviews by movie:', error);
      throw error;
    }
  },

  // READ: Get reviews by a specific user ID
  getReviewsByUserId: async (userId) => {
    try {
      const q = query(
        collection(db, REVIEWS_COLLECTION),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const reviews = [];
      querySnapshot.forEach((doc) => {
        reviews.push({ id: doc.id, ...doc.data() });
      });
      return reviews;
    } catch (error) {
      console.error('Error getting reviews by user:', error);
      throw error;
    }
  },

  // READ: Get a single review by ID
  getReviewById: async (reviewId) => {
    try {
      const docRef = doc(db, REVIEWS_COLLECTION, reviewId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Review not found');
      }
    } catch (error) {
      console.error('Error getting review by ID:', error);
      throw error;
    }
  },

  // UPDATE: Update an existing review
  updateReview: async (reviewId, updatedData) => {
    try {
      const docRef = doc(db, REVIEWS_COLLECTION, reviewId);
      const updatePayload = {
        ...updatedData,
        updatedAt: Timestamp.now() // Update timestamp
      };
      await updateDoc(docRef, updatePayload);
      return { id: reviewId, ...updatePayload };
    } catch (error) {
      console.error('Error updating review:', error);
      throw error;
    }
  },

  // DELETE: Delete a review
  deleteReview: async (reviewId) => {
    try {
      const docRef = doc(db, REVIEWS_COLLECTION, reviewId);
      await deleteDoc(docRef);
      return true;
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  }
};

// Export the service to use in components
export default reviewService;