// import React from "react";
// import { Link } from "react-router-dom";  // Import Link component
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Courses.css"; // Optional: You can add custom CSS if needed

// const courses = [
//     {
//         name: "Web Development",
//         image: "https://via.placeholder.com/150", // Replace with actual image URL
//         description: "Learn the fundamentals of web development including HTML, CSS, and JavaScript.",
//         link: "/course-page",  // Add the link to the course page
//     },
//     {
//         name: "Python Programming",
//         image: "https://via.placeholder.com/150", // Replace with actual image URL
//         description: "Master Python and learn to build web applications, data analysis, and more.",
//         link: "/python-programming",  // Add the link to the Python course page
//     },
//     {
//         name: "Java Programming",
//         image: "https://via.placeholder.com/150", // Replace with actual image URL
//         description: "Learn Java and build robust software applications, from desktop to mobile apps.",
//         link: "/",  // Add the link to the Java course page
//     },
// ];

// const Courses = () => {
//     return (
//         <div className="container my-5">
//             <h2 className="text-center mb-4">Courses</h2>
//             <div className="row">
//                 {courses.map((course, index) => (
//                     <div key={index} className="col-md-4 mb-4">
//                         <div className="card shadow-lg rounded">
//                             <img src={course.image} className="card-img-top" alt={course.name} />
//                             <div className="card-body">
//                                 <h5 className="card-title">{course.name}</h5>
//                                 <p className="card-text">{course.description}</p>
//                                 {/* Link component for navigation */}
//                                 <Link to={course.link} className="btn btn-dark">
//                                     Learn More
//                                 </Link>
//                             </div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default Courses;


import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Import Link for routing
import "bootstrap/dist/css/bootstrap.min.css";
import "./Courses.css"; // Optional: You can add custom CSS if needed
import axios from "axios";
import { useUser } from "./UserContext"; // Import UserContext

const Courses = () => {
    const { user } = useUser(); // Get the user from context
    const [courses, setCourses] = useState([]); // State to store courses
    const [loading, setLoading] = useState(true); // Loading state
    const [enrolling, setEnrolling] = useState(false); // State to manage enrollment loading

    // Fetch courses from backend
    const fetchCourses = async () => {
        try {
            const response = await axios.get("http://localhost/backend/api/fetch-courses.php");
            if (response.data.success) {
                setCourses(response.data.courses); // Set courses state
            } else {
                console.error("Failed to fetch courses");
            }
        } catch (error) {
            console.error("Error fetching courses:", error);
        } finally {
            setLoading(false); // Set loading to false after fetching data
        }
    };

    useEffect(() => {
        fetchCourses(); // Fetch courses when the component mounts
    }, []);

    const handleEnroll = async (courseTitle) => {
        if (!user || !user.userId) {
            console.error("❌ User ID is missing!", user);
            alert("User ID is missing. Please log in again.");
            return;
        }

        const requestData = {
            userId: user.userId,
            courseTitle: courseTitle,
        };

        console.log("📢 Sending Enrollment Request:", JSON.stringify(requestData));

        try {
            const response = await axios.post(
                "http://localhost/backend/api/enroll-course.php",
                requestData,
                {
                    headers: { "Content-Type": "application/json" },
                }
            );

            console.log("📢 Enrollment Response:", response.data);

            if (response.data.success) {
                alert("✅ Enrolled successfully!");
            } else {
                console.error("❌ Enrollment Failed:", response.data.message);
                alert(`❌ Enrollment failed: ${response.data.message}`);
            }
        } catch (error) {
            console.error("❌ Error enrolling in course:", error);
            alert("⚠ An error occurred. Please try again.");
        }
    };


    return (
        <div className="container my-5">
            <h2 className="text-center mb-4">Courses</h2>
            {loading ? (
                <div className="text-center">Loading courses...</div> // Show loading message
            ) : (
                <div className="row">
                    {courses.map((course, index) => {
                        console.log("🧐 Course Data:", course); // Debugging log
                        return (
                            <div key={index} className="col-md-4 mb-4">
                                <div className="card shadow-lg rounded">
                                    <img
                                        src={`http://localhost/backend/api/${course.image}`} // Full image URL
                                        className="card-img-top"
                                        alt={course.title}
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">{course.title}</h5>
                                        <p className="card-text">{course.description}</p>
                                        <p><strong>Enrolled Users:</strong> {course.enrolledUsers ? course.enrolledUsers.length : 0}</p> {/* Handle undefined enrolledUsers */}
                                        {/* Link component for navigation */}
                                        <Link to={course.link} className="btn btn-dark me-2">
                                            Learn More
                                        </Link>
                                        {/* Enroll button */}
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => handleEnroll(course.title)}  // Pass course.title instead
                                            disabled={enrolling}
                                        >
                                            {enrolling ? "Enrolling..." : "Enroll"}
                                        </button>


                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Courses;
