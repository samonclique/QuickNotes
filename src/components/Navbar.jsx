import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Notebook, LogOut, User } from 'lucide-react'

function Navbar() {
    const navigate = useNavigate()

  return (
    <nav>
        <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
            <Link to="/" className="flex items-center text-xl font-bold">
            <Notebook className="mr-2" />
            QuickNotes
            </Link>
            <div className="flex space-x-4">
            <Link to="/login" className="flex items-center">
                <User className="mr-2" />
                Login
            </Link>
            <Link to="/signup" className="flex items-center">
                <Notebook className="mr-2" />
                Sign Up
            </Link>
            <button onClick={() => navigate('/')} className="flex items-center">
                <LogOut className="mr-2" />
                Logout
            </button>
            </div>
        </div>
    </nav>
    
  )
}

export default Navbar
