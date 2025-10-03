import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";
import CardSlider from "./CardSlider";
import axios from "axios";
import { useUser } from "./UserContext";

const Dashboard = () => {
    const [videos, setVideos] = useState([]);
    const { user } = useUser(); // Get the user from context
    const [pythonProgress, setPythonProgress] = useState(0);
    const [completedVideos, setCompletedVideos] = useState(0);
    const [totalVideos, setTotalVideos] = useState(0);
    const [enrolledCourses, setEnrolledCourses] = useState([]); // Store enrolled courses
    const [loading, setLoading] = useState(true); // Loading state

    // Fetch progress for Python Programming (e.g., from backend)
    const fetchProgress = async (courseId) => {
        try {
            const response = await axios.get(`http://localhost/backend/routes/progress.php?course_id=${courseId}`);
            const { progress } = response.data;
            setPythonProgress(progress || 0);
        } catch (error) {
            console.error("Error fetching progress:", error);
            setPythonProgress(0);
        }
    };

    useEffect(() => {
        fetchProgress("python-programming"); // Fetch progress for Python Programming
    }, []);

    useEffect(() => {
        if (user && user.name) {
            const userName = user.name; // Use the user's name
            const fetchCourseData = async () => {
                try {
                    // Fetching courses for the user
                    const response = await axios.get(`http://localhost/backend/api/enrolled-courses.php?userName=${userName}`);

                    console.log("API response:", response.data); // Debug the API response

                    // Ensure the response data is an array
                    if (Array.isArray(response.data)) {
                        // Filter courses where the user is enrolled
                        const enrolledCourses = response.data.filter(course => {
                            // Check if enrolledUserNames exists and is an array
                            if (Array.isArray(course.enrolledUserNames)) {
                                // Check if the user's name is in the enrolledUserNames array
                                return course.enrolledUserNames.includes(userName);
                            }
                            return false; // Skip if enrolledUserNames is not an array
                        });

                        console.log('Enrolled courses:', enrolledCourses); // Debug the filtered courses
                        setEnrolledCourses(enrolledCourses); // Update the state with the enrolled courses
                    } else {
                        console.error('Received data is not an array', response.data);
                        setEnrolledCourses([]); // Default to empty array if data is not an array
                    }
                } catch (error) {
                    console.error('Error fetching enrolled courses:', error);
                    setEnrolledCourses([]); // Default to empty array on error
                } finally {
                    setLoading(false); // Set loading to false after fetching
                }
            };

            fetchCourseData();
        } else {
            setLoading(false); // Set loading to false if user is not available
        }
    }, [user]); // Dependency on `user` ensures it fetches courses when user changes

    // Default user name if not found
    const userName = user ? user.name : "Student";

    return (
        <div className="container my-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
                <h1 style={{ fontSize: "30px" }} className="me-3">
                    Welcome {userName}, continue learning
                </h1>
            </div>

            {/* Enrolled Courses Section */}
            <div className="my-4">
                <h3>My Enrolled Courses</h3>
                {loading ? (
                    <p>Loading...</p>
                ) : enrolledCourses.length > 0 ? (
                    <div className="row">
                        {enrolledCourses.map(course => (
                            <div key={course._id.$oid} className="col-md-6 mb-4">
                                <div className="card h-100 shadow">
                                    <img
                                        src={course.image ? `http://localhost/backend/api/${course.image}` : require("../img/sw.jpeg")}
                                        className="card-img-top"
                                        alt={course.title}
                                    />
                                    <div className="card-body">
                                        {/* Redirect to /python-programming for Python Programming */}
                                        {course.title === "Python Programming" ? (
                                            <Link to="/python-programming" className="card-title">
                                                <h5>{course.title}</h5>
                                            </Link>
                                        ) : (
                                            // Redirect to /course-page/:courseId for other courses
                                            <Link to={`/course-page/${course._id.$oid}`} className="card-title">
                                                <h5>{course.title}</h5>
                                            </Link>
                                        )}
                                        <p className="text-muted">{course.duration}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No courses enrolled yet.</p>
                )}
                <div className="text-end">
                    <a href="#see-all" className="text-primary">
                        SEE ALL
                    </a>
                </div>
            </div>

            {/* Degree & Certificate Programs Section */}
            <div className="mt-5">
                <div className="d-flex align-items-center">
                    <span className="me-2" role="img" aria-label="Degree Icon">
                        🎓
                    </span>
                    <h4 className="mb-0">Degree & Certificate Programs</h4>
                </div>
                <p className="text-muted">
                    Get a Job faster with our Degree & Certificate programs. <strong>Limited Scholarships only</strong>
                </p>
            </div>
            <CardSlider />
        </div>
    );
};

export default Dashboard;
