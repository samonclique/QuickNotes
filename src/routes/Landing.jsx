import React from "react";
import { Link } from "react-router-dom";
import { Notebook, CheckCircle, Zap, Lock } from "lucide-react";

function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-white ">
      <div className="container mx-auto px-4 py-16 ">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Notebook className="w-16 h-16 text-blue-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-600 max-w-2xl mx-auto mb-8">
            Capture your ideas with QuickNotes
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
            A simple, fast, and secure way to keep track of your thoughts,
            ideas, and important information.
          </p>
          <div className="flex flex-col justify-center sm:flex-row gap-4">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Get Started Here
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-indigo-600 font-medium rounded-lg hover:bg-indigo-100 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
