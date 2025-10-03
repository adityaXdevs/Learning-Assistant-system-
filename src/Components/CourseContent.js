import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css"; // Make sure this is imported
import apiClient from "../api/apiClient"; // Assuming apiClient is set up to handle requests
import axios from "axios";

const CourseContent = () => {
  const [selectedVideo, setSelectedVideo] = useState(0);
  const [videos, setVideos] = useState([]);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  useEffect(() => {
    // Fetch videos from the backend
    const fetchVideos = async () => {
      try {
        const response = await apiClient.get("/fetch-videos.php"); // Endpoint to fetch videos
        console.log(response.data);
        if (Array.isArray(response.data)) {
          setVideos(response.data);
        } else {
          console.error("Unexpected response format: expected an array.");
          setVideos([]); // Set to an empty array if response isn't as expected
        }
      } catch (error) {
        console.error("Failed to fetch videos", error);
      }
    };

    fetchVideos();
  }, []);

  const renderBadge = (status) => {
    if (status === "completed") {
      return <span className="badge rounded-pill bg-success">Completed</span>;
    } else if (status === "in-progress") {
      return <span className="badge rounded-pill bg-warning">In Progress</span>;
    } else {
      return <span className="badge rounded-pill bg-secondary">Incomplete</span>;
    }
  };

  // const markAsCompleted = async () => {
  //   // Update status in the local state
  //   setVideos((prevVideos) => {
  //     const updatedVideos = [...prevVideos];
  //     updatedVideos[selectedVideo].status = "completed";
  //     return updatedVideos;
  //   });

  //   const videoId = videos[selectedVideo]._id; // Get video ID
  //   try {
  //     // Send PUT request to update the video status
  //     const response = await apiClient.put(`/updateVideoStatus.php?id=${videoId}`, {
  //       status: "completed",
  //     });

  //     if (response.status === 200) {
  //       console.log('Video status updated to completed.');
  //     } else {
  //       console.error('Failed to update video status on the server.');
  //     }
  //   } catch (error) {
  //     console.error('Error updating video status in the database:', error);
  //   }

  //   // Move to next video if available
  //   if (selectedVideo < videos.length - 1) {
  //     setSelectedVideo(selectedVideo + 1);
  //   }
  // };
  //==============================================
  // const markAsCompleted = async () => {
  //   const videoId = videos[selectedVideo]._id.toString(); // Convert ObjectId to string

  //   if (!videoId) {
  //     console.error('Video ID is missing');
  //     return;
  //   }

  //   try {
  //     const response = await apiClient.put(`/updateVideoStatus.php?id=${videoId}`, {
  //       status: "completed",
  //     });

  //     if (response.status === 200) {
  //       console.log('Video status updated to completed.');
  //     } else {
  //       console.error('Failed to update video status on the server.');
  //     }
  //   } catch (error) {
  //     console.error('Error updating video status in the database:', error);
  //   }

  //   // Update status in local state
  //   setVideos((prevVideos) => {
  //     const updatedVideos = [...prevVideos];
  //     updatedVideos[selectedVideo].status = "completed";
  //     return updatedVideos;
  //   });

  //   // Move to next video if available
  //   if (selectedVideo < videos.length - 1) {
  //     setSelectedVideo(selectedVideo + 1);
  //   }
  // };
  //============**************************===============
  // const markAsCompleted = async () => {
  //   const video = videos[selectedVideo];  // Get the selected video

  //   if (!video || !video.title) {
  //     console.error("Video title is missing");
  //     return;  // Exit if the title is missing
  //   }

  //   try {
  //     // Send the PUT request to update the status
  //     const response = await apiClient.put(
  //       `/updateVideoStatus.php?title=${encodeURIComponent(video.title)}`,
  //       { status: "completed" }  // Send status as part of the request body
  //     );

  //     console.log("Video status updated:", response.data);
  //   } catch (error) {
  //     console.error("Error updating video status in the database:", error);
  //   }
  //   //Update status in local state
  //   setVideos((prevVideos) => {
  //     const updatedVideos = [...prevVideos];
  //     updatedVideos[selectedVideo].status = "completed";
  //     return updatedVideos;
  //   });

  //   // Move to next video if available
  //   if (selectedVideo < videos.length - 1) {
  //     setSelectedVideo(selectedVideo + 1);
  //   }
  // };
  const markAsCompleted = async () => {
    const video = videos[selectedVideo];  // Get the selected video

    if (!video || !video.title) {
      console.error("Video title is missing");
      return;  // Exit if the title is missing
    }

    console.log("Updating status for video:", video.title);  // Log the video title

    try {
      const response = await axios.put(
        `http://localhost/backend/api/updateVideoStatus.php?title=${encodeURIComponent(video.title)}`,
        { status: "completed" }  // Send status as part of the request body
      );
      console.log("Video status updated:", response.data);
    } catch (error) {
      console.error("Error updating video status in the database:", error);
    }


    // Update status in local state
    setVideos((prevVideos) => {
      const updatedVideos = [...prevVideos];
      updatedVideos[selectedVideo].status = "completed";
      return updatedVideos;
    });

    // Move to next video if available
    if (selectedVideo < videos.length - 1) {
      setSelectedVideo(selectedVideo + 1);
    }
  };


  const handleNext = () => {
    setVideos((prevVideos) => {
      const updatedVideos = [...prevVideos];
      if (updatedVideos[selectedVideo].status === "in-progress") {
        updatedVideos[selectedVideo].status = "incomplete";
      }
      if (selectedVideo < videos.length - 1) {
        updatedVideos[selectedVideo + 1].status = "in-progress";
      }
      return updatedVideos;
    });

    if (selectedVideo < videos.length - 1) {
      setSelectedVideo(selectedVideo + 1);
    }
  };

  const handlePrevious = () => {
    if (selectedVideo > 0) {
      setVideos((prevVideos) => {
        const updatedVideos = [...prevVideos];
        updatedVideos[selectedVideo].status = "incomplete";
        return updatedVideos;
      });
      setSelectedVideo((prevSelectedVideo) => prevSelectedVideo - 1);
    }
  };

  return (
    <div className="container mt-4">
      {/* Breadcrumb component */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/courses">Courses</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/python-programming">python programming</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {videos[selectedVideo]?.title || "Course Content"}
          </li>
        </ol>
      </nav>

      {videos.length > 0 ? (
        <div className="row">
          <div className="col-12 d-md-none">
            {/* Sidebar Toggle Button with Icon */}
            <button
              className="btn btn-primary mb-3"
              onClick={() => setSidebarVisible(!sidebarVisible)}
            >
              <i className={`bi ${sidebarVisible ? 'bi-x' : 'bi-list'}`} style={{ fontSize: '1.5rem' }}></i>
            </button>
          </div>

          {/* Sidebar */}
          <div className={`col-md-4 border-end ${sidebarVisible ? "d-block" : "d-none"} d-md-block`} style={{ maxHeight: "100vh", overflowY: "auto" }}>
            <div className="card-body scrollable-content">
              <h5 className="text-center">Learning Videos</h5>
              <ul className="list-group">
                {videos.map((video, index) => (
                  <li
                    className={`list-group-item d-flex justify-content-between align-items-center py-3 ${selectedVideo === index ? "bg-primary text-white" : "bg-light text-dark"}`}
                    key={index}
                    onClick={() => {
                      setSelectedVideo(index);    // Set selected video
                      setSidebarVisible(false);   // Close the sidebar when a video is selected
                    }}
                    style={{
                      cursor: "pointer",
                      transition: "0.3s",
                      borderBottom: index !== videos.length - 1 ? "1px solid #ddd" : "none",
                    }}
                  >
                    <div className="d-flex flex-column">
                      <Link to="#" className={`text-decoration-none ${selectedVideo === index ? "text-white" : "text-dark"}`}>
                        {video.title}
                      </Link>
                      <span style={{ fontSize: "14px", color: selectedVideo === index ? "white" : "black" }}>
                        {video.duration || "Unknown Duration"}
                      </span>
                    </div>
                    <div className="d-none d-md-flex align-items-center">{renderBadge(video.status)}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Video Player and Controls */}
          <div className="col-md-8 d-flex flex-column mt-3 mt-md-0">
            <div className="card-body">
              <h5 className="card-title">{videos[selectedVideo]?.title || "Untitled Video"}</h5>
              <p className="card-text">{videos[selectedVideo]?.content || "No content available for this video."}</p>
              <video width="100%" height="400" controls src={videos[selectedVideo]?.videoUrl || ""} type="video/mp4">
                Sorry, your browser doesn't support embedded videos.
                console.log(videos[selectedVideo]?.videoUrl);

              </video>

            </div>
            <div className="card-footer d-flex justify-content-between mt-2">
              <button className="btn btn-danger" onClick={handlePrevious} disabled={selectedVideo === 0}>
                Previous
              </button>
              <button className="btn btn-success" onClick={markAsCompleted}>
                Mark as Completed
              </button>
              <button className="btn btn-success" onClick={handleNext} disabled={selectedVideo === videos.length - 1}>
                Next
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-center">No videos available</p>
      )}
    </div>
  );
};

export default CourseContent;
