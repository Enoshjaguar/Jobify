import React from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Import Bootstrap
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // For navbar toggle
import { FaBriefcase, FaUserCircle } from "react-icons/fa";

const Homepage = () => {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3 text-info" href="#">
            Jobify
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item mx-2">
                <a className="nav-link text-light" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link text-light" href="#">
                  Jobs
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link text-light" href="#">
                  Companies
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link text-light" href="/login">
                  Login
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="btn btn-info text-dark fw-semibold" href="/signup">
                  Signup
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-light py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold text-dark animate__animated animate__fadeInDown">
            Find Your Dream Job with <span className="text-info">Jobify</span>
          </h1>
          <p className="lead text-muted animate__animated animate__fadeInUp">
            Your gateway to top companies and career opportunities.
          </p>
          <a href="#" className="btn btn-info btn-lg mt-3 shadow-sm">
            Explore Jobs
          </a>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-5 bg-white">
        <div className="container text-center">
          <div className="row">
            <div className="col-md-6 mb-4 animate__animated animate__zoomIn">
              <FaBriefcase size={50} className="text-info mb-3" />
              <h3 className="fw-bold">Find Jobs</h3>
              <p className="text-muted">
                Search from thousands of job listings across top industries.
              </p>
            </div>
            <div className="col-md-6 mb-4 animate__animated animate__zoomIn">
              <FaUserCircle size={50} className="text-info mb-3" />
              <h3 className="fw-bold">Create Profile</h3>
              <p className="text-muted">
                Showcase your skills and get noticed by recruiters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-light text-center py-3">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} Jobify | All Rights Reserved
        </p>
      </footer>
    </div>
  );
};

export default Homepage;
