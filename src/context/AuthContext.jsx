import React, { createContext, useContext, useState, useEffect} from 'react'
import { auth } from '../../firebaseconfig.js'
import { onAuthStateChanged, 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword, 
    signOut 
 } from 'firebase/auth'

const AuthContext = createContext()

//create a custom hook to use the AuthContext
export function useAuth() {
    return useContext(AuthContext)
}


// AuthProvider component to provide auth context to the app
// This component will wrap the entire app and provide auth state and functions
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    async function signup(email, password) {
        setError(null)
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password)
            setUser(userCredential.user)
        } catch (err) {
            setError(err.message)
        }
    }

    // login
    async function login(email, password) {
        setError(null)
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password)
            setUser(userCredential.user)
        } catch (err) {
            setError(err.message)
        }
    }


    // logout
    async function logout() {
        setError(null)
        try {
            await signOut(auth)
            setUser(null)
        } catch (err) {
            setError(err.message)
        }
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user)
            setLoading(false)
        }, (error) => {
            setError(error.message)
            setLoading(false)
        })

        return () => unsubscribe()
    }, [])
    const value = {
        user,
        loading,
        error,
        signup,
        login,
        logout
    }
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    )

}


