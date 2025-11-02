// Import React and routing
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Navbar component - Shows navigation menu at the top
function Navbar() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${searchQuery}`);
      setSearchQuery('');
    }
  };

  // Handle logout
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        {/* Logo/Brand */}
        <Link className="navbar-brand" to="/">
          <i className="bi bi-film me-2"></i>
          MovieReview
        </Link>

        {/* Mobile menu toggle button */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {/* Link 1: Home */}
            <li className="nav-item">
              <Link className="nav-link" to="/">
                <i className="bi bi-house-door me-1"></i>
                Home
              </Link>
            </li>
            
            {/* Link 2: Popular Movies */}
            <li className="nav-item">
              <Link className="nav-link" to="/?category=popular">
                <i className="bi bi-star me-1"></i>
                Popular
              </Link>
            </li>
            
            {/* Link 3: Now Playing */}
            <li className="nav-item">
              <Link className="nav-link" to="/?category=now-playing">
                <i className="bi bi-play-circle me-1"></i>
                Now Playing
              </Link>
            </li>
            
            {/* Link 4: All Reviews */}
            <li className="nav-item">
              <Link className="nav-link" to="/reviews">
                <i className="bi bi-chat-left-text me-1"></i>
                All Reviews
              </Link>
            </li>
            
            {/* Link 5: My Reviews - Only show if logged in */}
            {currentUser && (
              <li className="nav-item">
                <Link className="nav-link" to="/my-reviews">
                  <i className="bi bi-person-circle me-1"></i>
                  My Reviews
                </Link>
              </li>
            )}

            {/* Link 6: About */}
            <li className="nav-item">
              <Link className="nav-link" to="/about">
                <i className="bi bi-info-circle me-1"></i>
                About
              </Link>
            </li>
          </ul>

          {/* Search form */}
          <form className="d-flex me-3" onSubmit={handleSearch}>
            <input 
              className="form-control me-2" 
              type="search" 
              placeholder="Search movies..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="btn btn-outline-light" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </form>

          {/* Auth buttons */}
          <div className="d-flex align-items-center">
            {currentUser ? (
              <>
                <span className="text-light me-3">
                  <i className="bi bi-person-circle me-1"></i>
                  {currentUser.displayName || currentUser.email}
                </span>
                <button 
                  className="btn btn-outline-light"
                  onClick={handleLogout}
                >
                  <i className="bi bi-box-arrow-right me-1"></i>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light me-2">
                  <i className="bi bi-box-arrow-in-right me-1"></i>
                  Login
                </Link>
                <Link to="/register" className="btn btn-light">
                  <i className="bi bi-person-plus me-1"></i>
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;