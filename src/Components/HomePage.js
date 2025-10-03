// src/HomePage.js
import React from "react";
import { Link } from "react-router-dom";
import backImage from "../img/ab.jpg"; // Adjust path if necessary
import webImage from '../img/pro.jpg';
import java from '../img/deve.jpg';
import dev from '../img/dev.jpg';
// import dev from '../img/'
import "bootstrap/dist/css/bootstrap.min.css";
// import "./HomePage.css"; // Custom styles if needed

const HomePage = () => {
    return (
        <div>
            {/* Hero Section */}

            <header
                className="hero text-white text-center"
                style={{
                    backgroundImage: `url(${backImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    minHeight: "400px",
                }}
            >
                <div className="container">
                    <h1 className="display-4 text-dark bold">Welcome to Learning Hub</h1>
                    <p className="lead text-dark mt-7">Empower yourself with knowledge.</p>
                    <Link to="/courses" className="btn btn-light btn-lg mb-3">
                        Explore Courses
                    </Link>
                </div>
            </header>

            {/* Featured Courses Section */}
            <section className="featured-courses mt-5">
                <div className="container">
                    <h2 className="text-center">Featured Courses</h2>
                    <div className="row">
                        {/* Example Course Card */}
                        <div className="col-md-4">
                            <div className="card">
                                <img
                                    src={dev}
                                    className="card-img-top"
                                    alt="Course Thumbnail"
                                />
                                <div className="card-body">
                                    <h5 className="card-title">Software Development</h5>
                                    <p className="card-text">Short description of the course.</p>
                                    <Link to="/courses/1" className="btn btn-primary">
                                        View Course
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card">
                                <img
                                    src={java}
                                    className="card-img-top"
                                    alt="Course Thumbnail"
                                />
                                <div className="card-body">
                                    <h5 className="card-title">Java Programming</h5>
                                    <p className="card-text">Short description of the course.</p>
                                    <Link to="/courses/2" className="btn btn-primary">
                                        View Course
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card">
                                <img
                                    src={webImage}
                                    className="card-img-top"
                                    alt="Course Thumbnail"
                                />
                                <div className="card-body">
                                    <h5 className="card-title">Python Programming</h5>
                                    <p className="card-text">Short description of the course.</p>
                                    <Link to="/courses/3" className="btn btn-primary">
                                        View Course
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-light text-center py-3">
                <p>&copy; 2024 Learning Hub. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default HomePage;
