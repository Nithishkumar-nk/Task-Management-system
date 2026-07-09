import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../context/useAuth';
import { Navigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="home-page">
      <div className="hero">
        <h1>Organize your work with TaskFlow</h1>
        <p>
          A simple, fast task management system to create, track, and manage your
          team's work — with search, filters, priorities, due dates, and role-based
          access built in.
        </p>
        <div className="hero-actions">
          <Link to="/register" className="btn-primary">
            Get Started Free
          </Link>
          <Link to="/login" className="btn-secondary">
            Login
          </Link>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>Task Management</h3>
          <p>Create, update, delete and track tasks with status and priority.</p>
        </div>
        <div className="feature-card">
          <h3>Search &amp; Filter</h3>
          <p>Quickly find tasks by keyword, status, priority, or due date.</p>
        </div>
        <div className="feature-card">
          <h3>Secure by Design</h3>
          <p>JWT authentication, hashed passwords, and role-based access control.</p>
        </div>
        <div className="feature-card">
          <h3>Responsive</h3>
          <p>Works great on desktop, tablet, and mobile devices.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
