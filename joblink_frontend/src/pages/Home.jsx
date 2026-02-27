import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";


export default function Home() {
    

    const navigate = useNavigate();
  return (
    <div>

      {/* 🔵 NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
        <a className="navbar-brand fw-bold text-primary" href="#">
            JobLink
        </a>

        <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-2">Location</li>
            <li className="nav-item mx-2">Jobs</li>
            <li className="nav-item mx-2">Recommendations</li>

            {/* 🔐 AUTH BUTTONS */}
            <li className="nav-item mx-2">
                <button className="btn btn-outline-primary" onClick={() => navigate("/login")}>
                    Login
                    </button>
            </li>

            <li className="nav-item mx-2">
                <button className="btn btn-primary" onClick={() => navigate("/role")}>
                    Sign Up
                    </button>
            </li>
            </ul>
        </div>
        </nav>

      {/* 🖼️ HERO SECTION */}
      <div
        className="text-white text-center d-flex align-items-center"
        style={{
          height: "300px",
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <h1 className="fw-bold">Find Your Dream Job</h1>
          <p>Search. Apply. Succeed.</p>

          {/* 🔍 SEARCH BAR */}
          <div className="row justify-content-center mt-4">
            <div className="col-md-4">
              <input className="form-control" placeholder="Job title or keyword" />
            </div>
            <div className="col-md-3">
              <input className="form-control" placeholder="Location" />
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100">Search</button>
            </div>
          </div>
        </div>
      </div>

      {/* 📂 POPULAR CATEGORIES */}
      <div className="container mt-5">
        <h4 className="mb-3">Popular Job Categories</h4>

        <div className="row g-3">
          {["IT & Software", "Marketing", "Design", "Finance"].map((cat, i) => (
            <div key={i} className="col-md-3">
              <div className="card p-3 shadow-sm text-center">
                <h6>{cat}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 💼 FEATURED JOBS */}
      <div className="container mt-5">
        <h4 className="mb-3">Featured Jobs</h4>

        <div className="row g-3">
          {[1, 2, 3].map((job) => (
            <div key={job} className="col-md-4">
              <div className="card p-3 shadow-sm">
                <h5>Frontend Developer</h5>
                <p className="mb-1">Company: TechCorp</p>
                <p className="mb-2">Location: Chennai</p>

                <button className="btn btn-outline-primary btn-sm">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🗺️ MAP / SIDE SECTION */}
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-8">
            <img
              src="https://maps.gstatic.com/tactile/basepage/pegman_sherlock.png"
              alt="map"
              className="img-fluid rounded shadow"
            />
          </div>

          <div className="col-md-4">
            <div className="card p-3 shadow">
              <h5>Top Locations</h5>
              <ul>
                <li>Chennai</li>
                <li>Bangalore</li>
                <li>Hyderabad</li>
                <li>Mumbai</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}