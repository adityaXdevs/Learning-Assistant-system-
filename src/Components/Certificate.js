

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Certificate = () => {
//     const [email, setEmail] = useState("");
//     const [userName, setUserName] = useState(""); // Store the user name (first name)
//     const [error, setError] = useState("");

//     // Fetch user data from localStorage on component mount
//     useEffect(() => {
//         const user = JSON.parse(localStorage.getItem("user"));
//         if (user && user.name) {
//             setUserName(user.name); // Set the name from localStorage
//         }
//     }, []); // Empty array to run once on component mount

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError(""); // Clear previous errors

//         try {
//             const response = await axios.post("http://localhost/backend/api/login.php", { email });

//             if (response.data.success) {
//                 // Assuming you have the user name in response.data.name
//                 localStorage.setItem("user", JSON.stringify({
//                     user_id: response.data.user_id,
//                     name: response.data.name, // Ensure the name is part of the response
//                     email: response.data.email
//                 }));

//                 setUserName(response.data.name); // Set the user name in state for immediate use
//             } else {
//                 setError(response.data.error); // Handle error
//             }

//         } catch (err) {
//             console.error("Error fetching certificate data", err);
//             setError("Something went wrong. Please try again.");
//         }
//     };

//     return (
//         <div className="container mt-5">
//             <div className="card shadow-sm rounded">
//                 <div className="card-body d-flex flex-column align-items-center text-center">
//                     {error ? (
//                         <div className="alert alert-danger">{error}</div>
//                     ) : (
//                         <>
//                             <h2 className="mb-4">Congratulations!</h2>
//                             <h4>You have successfully completed the Python Programming Course!</h4>
//                             <div
//                                 className="mt-4 mb-4"
//                                 style={{
//                                     border: "5px solid #f4f4f4",
//                                     padding: "40px",
//                                     borderRadius: "10px",
//                                 }}
//                             >
//                                 <h5>Certificate of Completion</h5>
//                                 <p style={{ fontSize: "18px", color: "#333" }}>
//                                     This is to certify that
//                                 </p>
//                                 <h3 style={{ fontWeight: "bold", fontSize: "22px" }}>
//                                     {userName ? userName : "Loading..."} {/* Display user name */}
//                                 </h3>
//                                 <p>Has successfully completed the</p>
//                                 <h4 className="text-primary">
//                                     Python Programming in Hindi
//                                 </h4>
//                                 <p>Course on {new Date().toLocaleDateString()}</p>
//                                 <p>Instructor: John Smith</p>
//                             </div>
//                             {/* <div>
//                                 <button className="btn btn-primary" onClick={() => localStorage.clear()}>
//                                     Clear User Data (Logout)
//                                 </button>
//                             </div> */}
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Certificate;



// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';  // Ensure you're importing useLocation

// const Certificate = () => {
//     const location = useLocation();  // Extract location object
//     const user = location.state?.user;  // Extract user from state (ensure state is passed correctly)

//     const [userName, setUserName] = useState("");  // For storing user name
//     const [error, setError] = useState("");  // For storing error messages

//     useEffect(() => {
//         // If user data exists, set user name
//         if (user && user.name) {
//             setUserName(user.name);
//         } else {
//             setError("User data not found. Please log in.");  // Handle case where user is null
//         }
//     }, [user]);  // Rerun effect when `user` changes

//     // Debugging log
//     console.log('Location data on certificate page:', location);  // Check if state is passed correctly

//     return (
//         <div className="container mt-5">
//             <div className="card shadow-sm rounded">
//                 <div className="card-body d-flex flex-column align-items-center text-center">
//                     {error ? (
//                         <div className="alert alert-danger">{error}</div>  // Display error if user data not found
//                     ) : (
//                         <>
//                             <h2 className="mb-4">Congratulations!</h2>
//                             <h4>You have successfully completed the Python Programming Course!</h4>
//                             <div
//                                 className="mt-4 mb-4"
//                                 style={{
//                                     border: "5px solid #f4f4f4",
//                                     padding: "40px",
//                                     borderRadius: "10px",
//                                 }}
//                             >
//                                 <h5>Certificate of Completion</h5>
//                                 <p style={{ fontSize: "18px", color: "#333" }}>
//                                     This is to certify that
//                                 </p>
//                                 <h3 style={{ fontWeight: "bold", fontSize: "22px" }}>
//                                     {userName || "Loading..."}  {/* Display user name or "Loading..." */}
//                                 </h3>
//                                 <p>Has successfully completed the</p>
//                                 <h4 className="text-primary">Python Programming in Hindi</h4>
//                                 <p>Course on {new Date().toLocaleDateString()}</p>
//                                 <p>Instructor: John Smith</p>
//                             </div>
//                         </>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Certificate;
import React, { useState, useEffect } from 'react';
import { useUser } from './UserContext';  // Import the custom hook for user context

const Certificate = () => {
    const { user } = useUser();  // Get the user data from the context

    const [userName, setUserName] = useState("");  // Store user name in local state
    const [error, setError] = useState("");  // Handle error state

    useEffect(() => {
        // If user data exists, set the name
        if (user && user.name) {
            setUserName(user.name);
        } else {
            setError("User data not found. Please log in.");  // Handle case where user is not found
        }
    }, [user]);  // Only run this effect when `user` changes

    return (
        <div className="container mt-5">
            <div className="card shadow-sm rounded">
                <div className="card-body d-flex flex-column align-items-center text-center">
                    {error ? (
                        <div className="alert alert-danger">{error}</div>  // Display error message if user is not logged in
                    ) : (
                        <>
                            <h2 className="mb-4">Congratulations!</h2>
                            <h4>You have successfully completed the Python Programming Course!</h4>
                            <div
                                className="mt-4 mb-4"
                                style={{
                                    border: "5px solid #f4f4f4",
                                    padding: "40px",
                                    borderRadius: "10px",
                                }}
                            >
                                <h5>Certificate of Completion</h5>
                                <p style={{ fontSize: "18px", color: "#333" }}>
                                    This is to certify that
                                </p>
                                <h3 style={{ fontWeight: "bold", fontSize: "22px" }}>
                                    {userName || "Loading..."}  {/* Display the user name or "Loading..." */}
                                </h3>
                                <p>Has successfully completed the</p>
                                <h4 className="text-primary">Python Programming in Hindi</h4>
                                <p>Course on {new Date().toLocaleDateString()}</p>
                                <p>Instructor: John Smith</p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Certificate;
