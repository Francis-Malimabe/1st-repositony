// Import React and routing
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Auth Context
import { AuthProvider, useAuth } from './context/AuthContext';

// Import components and pages
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import MyReviews from './pages/MyReviews';
import AllReviews from './pages/AllReviews';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';

// Import CSS
import './App.css';

// Protected Route component - Only accessible when logged in
function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  
  return children;
}

// Main App component - Sets up routing for the entire application
function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          {/* Navbar appears on all pages */}
          <Navbar />
          
          {/* Define routes for different pages */}
          <Routes>
            {/* Route 1: Home page - Shows movies (PUBLIC) */}
            <Route path="/" element={<Home />} />
            
            {/* Route 2: Movie details page - Shows single movie with reviews (PUBLIC) */}
            <Route path="/movie/:id" element={<MovieDetails />} />
            
            {/* Route 3: My Reviews page - User's own reviews (PROTECTED) */}
            <Route 
              path="/my-reviews" 
              element={
                <ProtectedRoute>
                  <MyReviews />
                </ProtectedRoute>
              } 
            />
            
            {/* Route 4: All Reviews page - All reviews from all users (PUBLIC) */}
            <Route path="/reviews" element={<AllReviews />} />
            
            {/* Route 5: About page - Information about the app (PUBLIC) */}
            <Route path="/about" element={<About />} />

            {/* Route 6: Login page */}
            <Route path="/login" element={<Login />} />

            {/* Route 7: Register page */}
            <Route path="/register" element={<Register />} />
          </Routes>

          {/* Footer */}
          <footer className="bg-dark text-white text-center py-3 mt-5">
            <div className="container">
              <p className="mb-0">
                © 2024 Movie Review Platform | Powered by TMDB API & Firebase
              </p>
            </div>
          </footer>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;