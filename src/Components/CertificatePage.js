import React, { useState, useEffect } from "react";
import { useUser } from "./UserContext";  // Import the user context

const CertificatePage = () => {
    const { user } = useUser();  // Get the current user from context
    const [error, setError] = useState("");

    useEffect(() => {
        // If no user is found in the context, display an error
        if (!user || !user.email) {
            setError("User data not found. Please log in.");
        }
    }, [user]);  // Re-run effect when the user state changes

    if (error) {
        return (
            <div className="container mt-5">
                <div className="card shadow-sm rounded">
                    <div className="card-body d-flex flex-column align-items-center text-center">
                        <div className="alert alert-danger">{error}</div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <div className="card shadow-sm rounded">
                <div className="card-body d-flex flex-column align-items-center text-center">
                    <h2 className="mb-4">Congratulations!</h2>
                    <h4>You have successfully completed the Web Development Course!</h4>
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
                            {user.name || "Loading..."} {/* Display the user name from context */}
                        </h3>
                        <p>Has successfully completed the</p>
                        <h4 className="text-primary">Web Development</h4>
                        <p>Course on {new Date().toLocaleDateString()}</p>
                        <p>Instructor: John Smith</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CertificatePage;
