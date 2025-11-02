// Import React
import React from 'react';

// About page component - PAGE 5
function About() {
  return (
    <div className="container mt-4">
      <h1 className="mb-4">
        <i className="bi bi-info-circle me-2"></i>
        About Movie Review Platform
      </h1>

      {/* Project description */}
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title">
            <i className="bi bi-film me-2"></i>
            What is this?
          </h4>
          <p className="card-text">
            Movie Review Platform is a web application that allows movie enthusiasts 
            to discover popular films, read reviews from other users, and share their 
            own opinions about movies they've watched.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title">
            <i className="bi bi-star me-2"></i>
            Features
          </h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">
              <i className="bi bi-check-circle text-success me-2"></i>
              Browse popular, now playing, and top-rated movies
            </li>
            <li className="list-group-item">
              <i className="bi bi-check-circle text-success me-2"></i>
              Search for specific movies
            </li>
            <li className="list-group-item">
              <i className="bi bi-check-circle text-success me-2"></i>
              View detailed movie information
            </li>
            <li className="list-group-item">
              <i className="bi bi-check-circle text-success me-2"></i>
              Create reviews with ratings (1-5 stars)
            </li>
            <li className="list-group-item">
              <i className="bi bi-check-circle text-success me-2"></i>
              Read reviews from other users
            </li>
            <li className="list-group-item">
              <i className="bi bi-check-circle text-success me-2"></i>
              Edit and delete your own reviews
            </li>
          </ul>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title">
            <i className="bi bi-code-slash me-2"></i>
            Technology Stack
          </h4>
          <div className="row">
            <div className="col-md-4 mb-3">
              <h5 className="text-primary">Frontend</h5>
              <ul>
                <li>React</li>
                <li>React Router</li>
                <li>Bootstrap 5</li>
                <li>CSS</li>
              </ul>
            </div>
            <div className="col-md-4 mb-3">
              <h5 className="text-success">Backend</h5>
              <ul>
                <li>Node.js</li>
                <li>Express.js</li>
                <li>Axios</li>
                <li>CORS</li>
              </ul>
            </div>
            <div className="col-md-4 mb-3">
              <h5 className="text-warning">Database & API</h5>
              <ul>
                <li>Firebase Firestore</li>
                <li>TMDB API</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* How to Use */}
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title">
            <i className="bi bi-question-circle me-2"></i>
            How to Use
          </h4>
          <ol>
            <li className="mb-2">
              <strong>Browse Movies:</strong> Visit the home page to see popular movies. 
              Use the navigation menu to filter by category or search for specific movies.
            </li>
            <li className="mb-2">
              <strong>View Details:</strong> Click on any movie card to see detailed 
              information and read existing reviews.
            </li>
            <li className="mb-2">
              <strong>Write a Review:</strong> On the movie details page, click 
              "Write a Review", enter your name, rate the movie (1-5 stars), and write 
              your thoughts.
            </li>
            <li className="mb-2">
              <strong>Manage Your Reviews:</strong> Go to "My Reviews" page, enter your 
              name to find your reviews, then edit or delete them as needed.
            </li>
            <li className="mb-2">
              <strong>Explore Reviews:</strong> Visit "All Reviews" to see what other 
              users are saying about different movies.
            </li>
          </ol>
        </div>
      </div>

      {/* Contact Info */}
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="card-title">
            <i className="bi bi-envelope me-2"></i>
            Project Information
          </h4>
          <p>
            <strong>Course:</strong> Web Application Development - DIWA2110<br />
            <strong>Department:</strong> Faculty of Information Communication Technology<br />
            <strong>Assignment:</strong> Lab 2 - Movie Review Platform
          </p>
        </div>
      </div>

      {/* Footer note */}
      <div className="alert alert-info">
        <i className="bi bi-lightbulb me-2"></i>
        <strong>Note:</strong> Movie data is provided by The Movie Database (TMDB) API. 
        This project is for educational purposes only.
      </div>
    </div>
  );
}

export default About;