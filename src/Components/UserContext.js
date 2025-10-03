
// // UserContext.js
// import React, { createContext, useContext, useState } from 'react';

// // Create a Context for the user data
// const UserContext = createContext();

// // UserProvider component to wrap your app
// export const UserProvider = ({ children }) => {
//     const [user, setUser] = useState(null);

//     const login = (userData) => {
//         setUser(userData); // Set user data after login
//     };

//     const logout = () => {
//         setUser(null); // Clear user data on logout
//     };

//     const updateUser = (updatedUserData) => {
//         setUser(updatedUserData); // Update the user data
//     };

//     return (
//         <UserContext.Provider value={{ user, login, logout, updateUser }}>
//             {children}
//         </UserContext.Provider>
//     );
// };

// // Custom hook to use the UserContext
// export const useUser = () => {
//     return useContext(UserContext);
// };

import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));  // Restore user on reload
        }
    }, []);

    const login = (userData) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));  // Save to local storage
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => useContext(UserContext);
