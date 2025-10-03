// import React from "react";
// import { Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import videoThumbnail from "../img/video.gif"; // Replace with the path to your video thumbnail

// const SoftwareDeveloper = () => {
//     const lessons = [
//         { title: "Course Introduction", duration: "2m", status: "completed", path: "/Web" },
//         { title: "Setting Up the Development Environment", duration: "8m", status: "completed", path: "/Web" },
//         { title: "HTML Basics", duration: "5m", status: "completed", path: "/Web" },
//         { title: "CSS Fundamentals", duration: "10m", status: "completed", path: "/Web" },
//         { title: "JavaScript Essentials", duration: "12m", status: "completed", path: "/Web" },
//         { title: "Responsive Design with CSS", duration: "8m", status: "incomplete", path: "/Web" },
//         { title: "Intro to Web Hosting", duration: "7m", status: "notOpened", path: "/Web" },
//         { title: "Creating a Simple Web Page", duration: "15m", status: "completed", path: "/Web" },
//         { title: "JavaScript and the DOM", duration: "11m", status: "completed", path: "/Web" },
//         { title: "Final Project Overview", duration: "4m", status: "notOpened", path: "/Web" },
//     ];


//     const renderBadge = (status) => {
//         let badgeProps = {
//             className: "badge rounded-circle me-2",
//             style: { width: "25px", height: "25px", display: "flex", justifyContent: "center", alignItems: "center" },
//             "data-bs-toggle": "tooltip",
//             title: "",
//         };

//         switch (status) {
//             case "completed":
//                 badgeProps.style.backgroundColor = "rgba(0, 128, 0, 0.7)";
//                 badgeProps.title = "Completed";
//                 return <span {...badgeProps}><span style={{ fontSize: "14px", color: "green" }}>✓</span></span>;
//             case "incomplete":
//                 badgeProps.style.backgroundColor = "rgba(211, 211, 211, 0.7)";
//                 badgeProps.title = "Incomplete";
//                 return <span {...badgeProps}></span>;
//             case "notOpened":
//                 badgeProps.style.border = "1px solid rgba(211, 211, 211, 0.5)";
//                 badgeProps.title = "Not Opened";
//                 return <span {...badgeProps}></span>;
//             default:
//                 return null;
//         }
//     };

//     return (
//         <div className="container mt-5 shadow p-4 rounded">
//             <h2>Software Developer Course</h2>
//             <p>Details about the Software Developer course...</p>

//             <h5>Join the Telegram Channel</h5>
//             <div className="alert alert-info">
//                 Join our Telegram Channel for the latest updates on this course.
//                 <a href="#" className="btn btn-link"> Click here to join</a>
//             </div>

//             <h5>Learning Videos</h5>
//             <ul className="list-group">
//                 {lessons.map((lesson, index) => (
//                     <li className="list-group-item d-flex justify-content-between align-items-center py-3" key={index}>
//                         <div className="d-flex align-items-center">
//                             <img src={videoThumbnail} alt="Video thumbnail" className="me-2" style={{ width: "40px", height: "40px" }} />
//                             <div className="d-flex flex-column">
//                                 <Link to={lesson.path} className="text-decoration-none text-dark">{lesson.title}</Link>
//                                 <span style={{ fontSize: "14px", color: "black" }}>{lesson.duration}</span>
//                             </div>
//                         </div>
//                         <div>{renderBadge(lesson.status)}</div>
//                     </li>
//                 ))}
//             </ul>

//             <h5 className="mt-4">Learning Material</h5>
//             <ul className="list-group">
//                 <li className="list-group-item">
//                     <h6>PG Programs Overview</h6>
//                     <p>Get an overview of our programs offering in-depth knowledge and skills in software development.</p>
//                 </li>
//                 <li className="list-group-item">
//                     <h6>Quiz</h6>
//                     <p>Assess your understanding through quizzes available after each module.</p>
//                 </li>
//                 <li className="list-group-item">
//                     <h6>Claim Your Course Certificate</h6>
//                     <p>Complete the course to claim your certificate, showcasing your skills and knowledge.</p>
//                 </li>
//             </ul>
//         </div>
//     );
// };

// export default SoftwareDeveloper;


import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import videoThumbnail from "../img/video.gif"; // Replace with the path to your video thumbnail

const SoftwareDeveloper = () => {
    const [videos, setVideos] = useState([]); // Store lessons in videos state
    const [loading, setLoading] = useState(true);

    // Fetch lessons from the backend
    useEffect(() => {
        const fetchLessons = async () => {
            try {
                const response = await fetch('http://localhost/backend/api/lessons.php');
                const data = await response.json();  // Parse the response as JSON
                console.log("Fetched Data:", data);  // Log the fetched data to check its structure
                setVideos(data);  // Update state with fetched lessons
                setLoading(false);  // Set loading to false after fetching is complete
            } catch (error) {
                console.error("Error fetching lessons:", error);
                setLoading(false);  // Set loading to false even if there's an error
            }
        };

        fetchLessons();
    }, []);  // Empty dependency array means it runs once on component mount

    if (loading) {
        return <div className="text-center">Loading...</div>;  // Show Loading... while the data is being fetched
    }

    if (videos.length === 0) {
        return <div className="text-center">No lessons available for this course.</div>;  // Show no lessons message
    }

    // Render badge based on lesson status
    const renderBadge = (status) => {
        let badgeProps = {
            className: "badge rounded-circle me-2",
            style: { width: "25px", height: "25px", display: "flex", justifyContent: "center", alignItems: "center" },
            "data-bs-toggle": "tooltip",
            title: "",
        };

        switch (status) {
            case "completed":
                badgeProps.style.backgroundColor = "rgba(0, 128, 0, 0.7)";
                badgeProps.title = "Completed";
                return <span {...badgeProps}><span style={{ fontSize: "14px", color: "green" }}>✓</span></span>;
            case "incomplete":
                badgeProps.style.backgroundColor = "rgba(211, 211, 211, 0.7)";
                badgeProps.title = "Incomplete";
                return <span {...badgeProps}></span>;
            case "notOpened":
                badgeProps.style.border = "1px solid rgba(211, 211, 211, 0.5)";
                badgeProps.title = "Not Opened";
                return <span {...badgeProps}></span>;
            default:
                return null;
        }
    };

    return (
        <div className="container mt-5 shadow p-4 rounded">
            <h2>Software Developer Course</h2>
            <p>Details about the Software Developer course...</p>

            <h5>Join the Telegram Channel</h5>
            <div className="alert alert-info">
                Join our Telegram Channel for the latest updates on this course.
                <a href="#" className="btn btn-link"> Click here to join</a>
            </div>

            <h5>Learning Videos</h5>
            <ul className="list-group">
                {videos.map((lesson, index) => (
                    <li className="list-group-item d-flex justify-content-between align-items-center py-3" key={index}>
                        <div className="d-flex align-items-center">
                            <img src={videoThumbnail} alt="Video thumbnail" className="me-2" style={{ width: "40px", height: "40px" }} />
                            <div className="d-flex flex-column">
                                <Link to={lesson.path} className="text-decoration-none text-dark">{lesson.title}</Link>
                                <span style={{ fontSize: "14px", color: "black" }}>{lesson.duration}</span>
                            </div>
                        </div>
                        <div>{renderBadge(lesson.status)}</div>
                    </li>
                ))}
            </ul>

            <h5 className="mt-4">Learning Material</h5>
            <ul className="list-group">
                <li className="list-group-item">
                    <h6>PG Programs Overview</h6>
                    <p>Get an overview of our programs offering in-depth knowledge and skills in software development.</p>
                </li>
                <li className="list-group-item">
                    <h6>Quiz</h6>
                    <p>Assess your understanding through quizzes available after each module.</p>
                </li>
                <li className="list-group-item">
                    <h6>Claim Your Course Certificate</h6>
                    <p>Complete the course to claim your certificate, showcasing your skills and knowledge.</p>
                </li>
            </ul>
        </div>
    );
};

export default SoftwareDeveloper;
