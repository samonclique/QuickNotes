import React, { useState } from 'react'
import { db } from '../../firebaseconfig.js'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext.jsx'
import { PenLine } from 'lucide-react'

function NoteForm() {
    const { user } = useAuth()
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const notesCollectionRef = collection(db, 'notes')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setSuccess(false)
        if (!title.trim || !content.trim) {
            setError('Title and content are required')
            return
        }
        try {
            setError(null)
            setLoading(true)
            await addDoc(notesCollectionRef, {
                title: title.trim(),
                content: content.trim(),
                userId: user.uid,
                createdAt: serverTimestamp()
            })
            setTitle('')
            setContent('')
            setSuccess(true)
            console.log('Note added successfully')
            setTimeout(() => {
                setSuccess(false)
            }, 3000)
        } catch (err) {
            setError("Failed to create note " + err.message)
        } finally {
            setLoading(false)
        }
    }
  return (
    <div className="min-w-md mx-auto mt-10 p-6 mb-8 bg-white rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        <PenLine className="w-5 h-5 text-indigo-600 mr-2" />
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Create a Note</h2>
      </div>

        {error && (
            <div className="bg-red-50 p-3 rounded-md mb-4 text-red-500 text-sm">
                {error}
            </div>
            )}

        {success && (
            <div className="bg-green-50 p-3 rounded-md mb-4 text-green-500 text-sm">
                Note created successfully!
            </div>
        )}


        <form onSubmit={handleSubmit} className="space-y-4">
            <div className='mb-4'>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                </label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="Enter note title"
                    maxLength={100}
                />
            </div>
            <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">
                    Content
                </label>
                <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    rows="4"
                    placeholder="Write your note here..."
                ></textarea>
            </div>
            <button
                type="submit"
                disabled={loading}
                className={`w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
                {loading ? 'Creating...' : 'Create Note'}
            </button>
        </form>
    </div>
  )
}

export default NoteForm
