// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const ProfileSettings = ({ user, onUpdateProfile }) => {
//     const [name, setName] = useState(user ? user.name : "");
//     const [password, setPassword] = useState("");
//     const [profilePic, setProfilePic] = useState(null);
//     const [preview, setPreview] = useState(
//         user && user.profile_pic
//             ? `http://localhost/backend/uploads/profile_pics/${user.profile_pic}`
//             : '/img/avatar.png'  // Default avatar if user has no profile picture
//     );

//     useEffect(() => {
//         if (user) {
//             const profileImageUrl = user.profile_pic
//                 ? `http://localhost/backend/uploads/profile_pics/${user.profile_pic}`
//                 : '/img/avatar.png';
//             setPreview(profileImageUrl);
//         }
//     }, [user]);

//     useEffect(() => {
//         console.log("Preview Image URL:", preview);  // Log the preview to check if it's being updated
//     }, [preview]);

//     const handleFileChange = (e) => {
//         const file = e.target.files[0];
//         setProfilePic(file);

//         if (file) {
//             const reader = new FileReader();
//             reader.onloadend = () => setPreview(reader.result);  // Set base64 for preview
//             reader.readAsDataURL(file);
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const formData = new FormData();
//         formData.append("user_id", user ? user.userId : "");
//         formData.append("name", name);
//         formData.append("password", password);

//         if (profilePic) {
//             formData.append("profile_pic", profilePic);
//         }

//         try {
//             const response = await axios.post(
//                 "http://localhost/backend/api/updateProfile.php",
//                 formData,
//                 {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                     },
//                 }
//             );

//             if (response.data.success) {
//                 alert("Profile updated successfully");

//                 // Extract image filename (assuming response gives only the filename)
//                 const updatedProfilePic = response.data.profile_pic;

//                 // Check if the response profile_pic is already a full URL or just a filename
//                 const profilePicUrl = updatedProfilePic.startsWith("http")
//                     ? updatedProfilePic
//                     : `${updatedProfilePic}`;

//                 // Set the preview URL to the correct URL
//                 setPreview(profilePicUrl);

//                 console.log("Updated image:", profilePicUrl); // For debugging purposes

//                 // Pass the updated profile picture to the parent component
//                 onUpdateProfile(name, password, updatedProfilePic);
//             } else {
//                 alert("Failed to update profile");
//             }
//         } catch (err) {
//             console.error("Error updating profile:", err);
//             alert("An error occurred. Please try again.");
//         }
//     };

//     return (
//         <div className="container mt-5">
//             <h2>Profile Settings</h2>
//             <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                     <label htmlFor="name" className="form-label">Full Name</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="name"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                     />
//                 </div>

//                 <div className="mb-3">
//                     <label htmlFor="password" className="form-label">New Password</label>
//                     <input
//                         type="password"
//                         className="form-control"
//                         id="password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                     />
//                 </div>

//                 <div className="mb-3">
//                     <label htmlFor="profilePic" className="form-label">Profile Picture</label>
//                     <input
//                         type="file"
//                         className="form-control"
//                         id="profilePic"
//                         onChange={handleFileChange}
//                     />
//                     {preview && <img src={preview} alt="Profile Image" style={{ width: '150px', height: '150px', borderRadius: '50%' }} />}
//                 </div>

//                 <button type="submit" className="btn btn-primary">Save Changes</button>
//             </form>
//         </div>
//     );
// };

// export default ProfileSettings;



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const ProfileSettings = ({ user, onUpdateProfile }) => {
//     const [name, setName] = useState(user ? user.name : "");
//     const [password, setPassword] = useState("");
//     const [profilePic, setProfilePic] = useState(null);
//     const [preview, setPreview] = useState(
//         user && user.profile_pic
//             ? `http://localhost/backend/uploads/profile_pics/${user.profile_pic}`
//             : '/img/avatar.png'  // Default avatar if user has no profile picture
//     );

//     // Update preview when user data changes (initial load or after update)
//     useEffect(() => {
//         if (user && user.profile_pic) {
//             const profileImageUrl = `http://localhost/backend/uploads/profile_pics/${user.profile_pic}`;
//             setPreview(profileImageUrl);
//         } else {
//             setPreview('/img/avatar.png');
//         }
//     }, [user]);

//     useEffect(() => {
//         console.log("Preview Image URL:", preview);  // Log the preview to check if it's being updated
//     }, [preview]);

//     const handleFileChange = (e) => {

//         const file = e.target.files[0];
//         setProfilePic(file);

//         if (file) {
//             const reader = new FileReader();
//             reader.onloadend = () => setPreview(reader.result);  // Set base64 for preview
//             reader.readAsDataURL(file);
//         }
//     };



//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         const formData = new FormData();
//         formData.append("user_id", user ? user.userId : "");
//         formData.append("name", name);
//         formData.append("password", password);

//         if (profilePic) {
//             formData.append("profile_pic", profilePic);
//         }

//         try {
//             const response = await axios.post(
//                 "http://localhost/backend/api/updateProfile.php",
//                 formData,
//                 {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                     },
//                 }
//             );

//             if (response.data.success) {
//                 alert("Profile updated successfully");

//                 // Extract image filename (assuming response gives only the filename)
//                 const updatedProfilePic = response.data.profile_pic;

//                 // Check if the response profile_pic is already a full URL or just a filename
//                 const profilePicUrl = updatedProfilePic.startsWith("http")
//                     ? updatedProfilePic
//                     : `${updatedProfilePic}`;

//                 // Set the preview URL to the correct URL immediately after submission
//                 setPreview(profilePicUrl);

//                 console.log("Updated image:", profilePicUrl); // For debugging purposes

//                 // Pass the updated profile picture to the parent component
//                 onUpdateProfile(name, password, updatedProfilePic);
//             } else {
//                 alert("Failed to update profile");
//             }
//         } catch (err) {
//             console.error("Error updating profile:", err);
//             alert("An error occurred. Please try again.");
//         }
//     };


//     return (
//         <div className="container mt-5">
//             <h2>Profile Settings</h2>
//             <form onSubmit={handleSubmit}>
//                 <div className="mb-3">
//                     <label htmlFor="name" className="form-label">Full Name</label>
//                     <input
//                         type="text"
//                         className="form-control"
//                         id="name"
//                         value={name}
//                         onChange={(e) => setName(e.target.value)}
//                     />
//                 </div>

//                 <div className="mb-3">
//                     <label htmlFor="password" className="form-label">New Password</label>
//                     <input
//                         type="password"
//                         className="form-control"
//                         id="password"
//                         value={password}
//                         onChange={(e) => setPassword(e.target.value)}
//                     />
//                 </div>

//                 <div className="mb-3">
//                     <label htmlFor="profilePic" className="form-label">Profile Picture</label>
//                     <input
//                         type="file"
//                         className="form-control"
//                         id="profilePic"
//                         onChange={handleFileChange}
//                     />
//                     {preview && <img src={preview} alt="Profile Image" style={{ width: '150px', height: '150px', borderRadius: '50%' }} />}
//                 </div>

//                 <button type="submit" className="btn btn-primary">Save Changes</button>
//             </form>
//         </div>
//     );
// };

// export default ProfileSettings;



import React, { useState, useEffect } from "react";
import axios from "axios";

const ProfileSettings = ({ user, onUpdateProfile }) => {
    const [name, setName] = useState(user ? user.name : "");
    const [password, setPassword] = useState("");
    const [profilePic, setProfilePic] = useState(null);
    const [preview, setPreview] = useState('');

    // Update preview when user data changes (initial load or after update)
    useEffect(() => {
        if (user && user.profile_pic) {
            // If the user has a profile picture, use the URL from the backend
            setPreview(`http://localhost/backend/uploads/profile_pics/${user.profile_pic}`);
        } else {
            // If no profile picture, use the default avatar
            setPreview('/img/avatar.png');
        }
    }, [user]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setProfilePic(file);

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);  // Set base64 for preview
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("user_id", user ? user.userId : "");
        formData.append("name", name);
        formData.append("password", password);

        if (profilePic) {
            formData.append("profile_pic", profilePic);
        }

        try {
            const response = await axios.post(
                "http://localhost/backend/api/updateProfile.php",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            if (response.data.success) {
                alert("Profile updated successfully");

                // Extract image filename (assuming response gives only the filename)
                const updatedProfilePic = response.data.profile_pic;

                // Check if the response profile_pic is already a full URL or just a filename
                const profilePicUrl = updatedProfilePic.startsWith("http")
                    ? updatedProfilePic
                    : `http://localhost/backend/uploads/profile_pics/${updatedProfilePic}`;

                // Set the preview URL to the correct URL immediately after submission
                setPreview(profilePicUrl);

                console.log("Updated image:", profilePicUrl); // For debugging purposes

                // Pass the updated profile picture to the parent component
                onUpdateProfile(name, password, updatedProfilePic);
            } else {
                alert("Failed to update profile");
            }
        } catch (err) {
            console.error("Error updating profile:", err);
            alert("An error occurred. Please try again.");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Profile Settings</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">New Password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="profilePic" className="form-label">Profile Picture</label>
                    <input
                        type="file"
                        className="form-control"
                        id="profilePic"
                        onChange={handleFileChange}
                    />
                    {preview && (
                        <img
                            src={preview}
                            alt="Profile Image"
                            style={{ width: '150px', height: '150px', borderRadius: '50%' }}
                        />
                    )}
                </div>

                <button type="submit" className="btn btn-primary">Save Changes</button>
            </form>
        </div>
    );
};

export default ProfileSettings;
