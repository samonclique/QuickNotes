import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Landing from './routes/Landing.jsx';
import Login from './routes/Login.jsx';
import SignUp from './routes/SignUp.jsx';
import Navbar from './components/Navbar.jsx';
import { useAuth } from './context/AuthContext.jsx';
import Dashboard from './routes/Dashboard.jsx';
import ProtectedRoutes from './components/ProtectedRoutes.jsx';


function App() {
  const { user, loading } = useAuth();
  // Check if the user is authenticated
  if (loading) {
    // If loading, you can return a loading spinner or null
    return (
    <div className='flex items-center bg-slate-50 justify-center min-h-screen'>
      <div className='animate-pulse text-indigo-600 text-xl'>
        Loading QuickNotes
        </div>
    </div>
    ); 
  }
  
  return (
    <>
      <Router>
        <div className='min-h-screen bg-slate-50'>
        <Navbar />
        <Routes>
          <Route path="/" element={user ? 
            <Navigate to="/dashboard" replace /> : 
            <Landing />} 
          />
          <Route path="/login" element={ user ? 
            <Navigate to="/dashboard" replace /> :
            <Login />} 
          />
          <Route path="/signup" element={ user ? 
            <Navigate to="/dashboard" replace /> :
            <SignUp />} 
          />
          <Route path="/dashboard" element={ <ProtectedRoutes>
            <div className='container mx-auto py-8 px-4'>
              <Dashboard /> 
              </div>  
            </ProtectedRoutes>}
            />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        </div>
      </Router>
    </>
  );
}

export default App;
