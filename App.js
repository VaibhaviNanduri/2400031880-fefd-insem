import React from 'react';
// Import routing components
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// Import page components
import Home from './pages/Home';
import Courses from './pages/Courses';
import Contact from './pages/Contact';

// --- Simple CSS for styling the navigation ---
const navStyle = {
  listStyleType: 'none',
  margin: 0,
  padding: 0,
  overflow: 'hidden',
  backgroundColor: '#333',
  display: 'flex',
};

const linkStyle = {
  display: 'block',
  color: 'white',
  textAlign: 'center',
  padding: '14px 16px',
  textDecoration: 'none',
};

const liStyle = {
  // Can be used for specific list item styling
};
// ----------------------------------------------


function App() {
  return (
    // 1. Wrap the entire app with <Router> (or BrowserRouter)
    <Router>
      <div style={{ padding: '20px' }}>
        
        {/* 2. Add navigation links at the top */}
        <nav>
          <ul style={navStyle}>
            <li style={liStyle}>
              {/* Use <Link> for navigation instead of <a> tags */}
              <Link to="/" style={linkStyle}>Home</Link>
            </li>
            <li style={liStyle}>
              <Link to="/courses" style={linkStyle}>Courses</Link>
            </li>
            <li style={liStyle}>
              <Link to="/contact" style={linkStyle}>Contact</Link>
            </li>
          </ul>
        </nav>

        <hr />
        
        {/* 3. Define the routing area using <Routes> */}
        <Routes>
          {/* 4. Define individual routes using <Route> */}
          {/* 'path' is the URL, 'element' is the component to render */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Optional: A catch-all route for 404 Not Found */}
          <Route path="*" element={<h3>404 Page Not Found</h3>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;