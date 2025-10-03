// import React from "react";
// import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
// import { UserProvider, useUser } from './Components/UserContext'; // Import UserContext

// // Importing other components
// import Navbar from "./Components/Navbar";
// import HomePage from "./Components/HomePage";
// import Dashboard from "./Components/Dashboard";
// import SoftwareDeveloper from "./Components/SoftwareDeveloper";
// import PythonProgramming from "./Components/PythonProgramming";
// import CourseContent from "./Components/CourseContent";
// import Login from "./Components/Login";
// import Register from "./Components/Register";
// import Web from "./Components/Web";
// import CoursePage from "./Components/CoursePage";
// import Courses from "./Components/Courses";
// import AssessmentPage from "./Components/AssessmentPage"; // Existing Assessment Page
// import AssessmentPageSoft from "./Components/AssessmentPageSoft"; // New Assessment Page (Soft)
// import Certificate from "./Components/Certificate"; // Existing Certificate Component
// import CertificatePage from "./Components/CertificatePage"; // New Certificate Page
// import ResultPage from './Components/ResultPage';
// import ProfileSettings from './Components/ProfileSettings';
// import ResultSoftPage from './Components/ResultSoftPage';

// const App = () => {
//   const navigate = useNavigate();
//   const { user, login, logout, updateUser } = useUser(); // Access user context here

//   // Handle login
//   const handleLogin = (userData) => {
//     console.log('Received login data:', userData);
//     login(userData); // Set user data in context
//     navigate('/certificate'); // Navigate to certificate after login
//   };

//   // Handle logout
//   const handleLogout = () => {
//     logout(); // Clear user data from context
//     navigate("/"); // Redirect to home after logout
//   };

//   // Handle profile updates (from ProfileSettings)
//   const handleUpdateProfile = (updatedUserData) => {
//     updateUser(updatedUserData); // Update the user context with new profile data
//     navigate('/profile'); // Optionally, navigate to profile page after update
//   };

//   return (
//     <div className="App">
//       <Navbar isAuthenticated={user !== null} onLogout={handleLogout} user={user} />
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<HomePage />} />
//         <Route path="/login" element={<Login onLogin={handleLogin} />} />
//         <Route path="/register" element={<Register />} />

//         {/* Protected Routes for Authenticated Users */}
//         {user ? (
//           <>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/software-developer" element={<SoftwareDeveloper />} />
//             <Route path="/python-programming" element={<PythonProgramming />} />
//             <Route path="/course-content" element={<CourseContent />} />
//             <Route path="/web" element={<Web />} />
//             <Route path="/course-page" element={<CoursePage />} />
//             <Route path="/courses" element={<Courses />} />

//             {/* Existing Assessment Page */}
//             <Route path="/assessment/:id" element={<AssessmentPage />} />

//             {/* New Assessment Page (Soft) */}
//             <Route path="/assessment-soft/:id" element={<AssessmentPageSoft />} />
//             <Route path="/result-soft" element={<ResultSoftPage />} />

//             {/* Certificate Pages */}
//             <Route path="/certificate" element={<Certificate />} />
//             <Route path="/new-certificate" element={<CertificatePage />} />

//             <Route path="/result" element={<ResultPage />} />
//             {/* Profile settings page with user data */}
//             <Route path="/profile" element={<ProfileSettings user={user} onUpdateProfile={handleUpdateProfile} />} />

//             {/* Default route for protected pages */}
//             <Route path="*" element={<Navigate to="/dashboard" />} />
//           </>
//         ) : (
//           // Redirect to login if not authenticated
//           <Route path="*" element={<Navigate to="/login" />} />
//         )}
//       </Routes>
//     </div>
//   );
// };

// // Wrap the entire App with UserProvider
// const AppWithProvider = () => (
//   <UserProvider>
//     <App />
//   </UserProvider>
// );

// export default AppWithProvider;

import React from "react";
import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
import { UserProvider, useUser } from './Components/UserContext'; // Import UserContext

// Importing other components
import Navbar from "./Components/Navbar";
import HomePage from "./Components/HomePage";
import Dashboard from "./Components/Dashboard";
import SoftwareDeveloper from "./Components/SoftwareDeveloper";
import PythonProgramming from "./Components/PythonProgramming";
import CourseContent from "./Components/CourseContent";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Web from "./Components/Web";
import CoursePage from "./Components/CoursePage";
import Courses from "./Components/Courses";
import AssessmentPage from "./Components/AssessmentPage"; // Existing Assessment Page
import AssessmentPageSoft from "./Components/AssessmentPageSoft"; // New Assessment Page (Soft)
import Certificate from "./Components/Certificate"; // Existing Certificate Component
import CertificatePage from "./Components/CertificatePage"; // New Certificate Page
import ResultPage from './Components/ResultPage';
import ProfileSettings from './Components/ProfileSettings';
import ResultSoftPage from './Components/ResultSoftPage';

// ProtectedRoute component to handle authenticated routes
const ProtectedRoute = ({ children }) => {
  const { user } = useUser();
  return user ? children : <Navigate to="/login" />;
};

const App = () => {
  const navigate = useNavigate();
  const { user, login, logout, updateUser } = useUser(); // Access user context here

  // Handle login
  const handleLogin = (userData) => {
    console.log('Received login data:', userData);
    login(userData); // Set user data in context
    navigate('/dashboard'); // Navigate to dashboard after login
  };

  // Handle logout
  const handleLogout = () => {
    logout(); // Clear user data from context
    navigate("/"); // Redirect to home after logout
  };

  // Handle profile updates (from ProfileSettings)
  const handleUpdateProfile = (updatedUserData) => {
    updateUser(updatedUserData); // Update the user context with new profile data
    navigate('/profile'); // Optionally, navigate to profile page after update
  };

  return (
    <div className="App">
      <Navbar isAuthenticated={user !== null} onLogout={handleLogout} user={user} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes for Authenticated Users */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/software-developer"
          element={
            <ProtectedRoute>
              <SoftwareDeveloper />
            </ProtectedRoute>
          }
        />
        <Route
          path="/python-programming"
          element={
            <ProtectedRoute>
              <PythonProgramming />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course-content"
          element={
            <ProtectedRoute>
              <CourseContent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/web"
          element={
            <ProtectedRoute>
              <Web />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course-page/:courseId"
          element={
            <ProtectedRoute>
              <CoursePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />

        {/* Existing Assessment Page */}
        <Route
          path="/assessment/:id"
          element={
            <ProtectedRoute>
              <AssessmentPage />
            </ProtectedRoute>
          }
        />

        {/* New Assessment Page (Soft) */}
        <Route
          path="/assessment-soft/:id"
          element={
            <ProtectedRoute>
              <AssessmentPageSoft />
            </ProtectedRoute>
          }
        />
        <Route
          path="/result-soft"
          element={
            <ProtectedRoute>
              <ResultSoftPage />
            </ProtectedRoute>
          }
        />

        {/* Certificate Pages */}
        <Route
          path="/certificate"
          element={
            <ProtectedRoute>
              <Certificate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/new-certificate"
          element={
            <ProtectedRoute>
              <CertificatePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <ResultPage />
            </ProtectedRoute>
          }
        />

        {/* Profile settings page with user data */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfileSettings user={user} onUpdateProfile={handleUpdateProfile} />
            </ProtectedRoute>
          }
        />

        {/* Default route for protected pages */}
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <Navigate to="/dashboard" />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

// Wrap the entire App with UserProvider
const AppWithProvider = () => (
  <UserProvider>
    <App />
  </UserProvider>
);

export default AppWithProvider;