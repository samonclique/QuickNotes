import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Notebook, LogOut, User } from 'lucide-react'
import { useAuth } from '../context/AuthContext';

function Navbar() {
    const navigate = useNavigate()
    const { user, logout } = useAuth();
    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error("Failed to logout:", error);
        }
    };
    
    

  return (
    <nav className='bg-white shadow-sm'>
        <div className='container mx-auto px-4'>
            <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
            <Notebook className="h-8 w-8 text-indigo-600" />
            <span className='text-xl font-semibold text-gray-900'>
            QuickNotes
            </span>
            </Link>

            { user ? (
            <div className="flex space-x-4">
            <Link to="/dashboard" className="flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                <User className="h-4 w-4 mr-1" />
                <span className="hidden md:inline">
                {user.email}
                </span>
            </Link>
            <button onClick={handleLogout} className="flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                <LogOut className="h-4 w-4 mr-1" />
                Logout
            </button>
            </div>

            ) :
            (
                <div className="flex space-x-4">
            <Link to="/login" className="flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                Login
            </Link>
            <Link to="/signup" className="flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                <Notebook className="mr-2" />
                Sign Up
            </Link>
            <button onClick={() => navigate('/')} className="flex items-center text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors">
                <LogOut className="mr-2" />
                Logout
            </button>
            </div>

            )}
            
            </div>

        </div>
    </nav>
    
  )
}

export default Navbar
