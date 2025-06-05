import React from 'react'
import { Notebook } from 'lucide-react'
import { Link,useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SignUp() {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [passwordConfirm, setPasswordConfirm] = React.useState('')
    const [error, setError] = React.useState(null)
    const [loading, setLoading] = React.useState(false)

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password || !passwordConfirm) {
            setError("All fields are required");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters long");
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError("Invalid email format");
            return;
        }

        if (password !== passwordConfirm) {
            setError("Passwords do not match");
            return;
        }
        try {
            setError(null);
            setLoading(true);
            await signup(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }


  return (
     <div className="max-w-md mx-auto mt-10 rounded-lg">
      <div className="bg-white p-8 rounded-lg shadow-md">
        <div className="flex flex-col items-center mb-6">
          <Notebook className="w-12 h-12 text-indigo-600 mb-2" />
            <h2 className="text-2xl font-bold text-gray-900">
                Create Account
            </h2>
          <p className="text-gray-600">
            Start taking notes with QuickNotes
            </p>

            
            {error && (
            <div className="bg-red-50 p-3 rounded-md mb-4 text-red-500 text-sm">
                {error}
            </div>
            )}


          <form className="mt-4" onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                id="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:ring-2"
                placeholder="Email"
                value={email}
                required
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                id="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:ring-2"
                placeholder="********"
                value={password}
                required
              />

            </div>
            <div className="mb-4">
              <label
                htmlFor="password-confirm"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Confirm Password
              </label>
              <input
                onChange={(e) => setPasswordConfirm(e.target.value)}
                type="password"
                id="password-confirm"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:ring-2"
                placeholder="*********"
                value={passwordConfirm}
                required
              />

            </div>
            <button
              className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2
            focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              type="submit"
                disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign up"}
            </button>
          </form>

          <div className="mt-6 text-sm text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-600 hover:text-indigo-500"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUp
