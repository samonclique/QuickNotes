import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoutes({ children }) {
  const { user, loading } = useAuth()
    // Check if the user is authenticated
    if (loading) {
        // If loading, you can return a loading spinner or null
        return null; // or <LoadingSpinner />
    }
    if (!user) {
        // If not authenticated, redirect to login page
        return <Navigate to="/login" replace />;
    }


  return children;
  // If authenticated, render the children components
}

export default ProtectedRoutes
