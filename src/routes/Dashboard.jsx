import React, { useState, useEffect} from 'react'
import NoteForm from "../components/NoteForm"
import NoteCard from "../components/NoteCard"
import { useAuth } from '../context/AuthContext.jsx'
import { db } from '../../firebaseconfig.js'
import { doc, getDoc, query, where, collection,onSnapshot  } from 'firebase/firestore'
import { StickyNote, FileWarning } from 'lucide-react'

function Dashboard() {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { user } = useAuth()
    const [notes, setNotes] = useState(null)

    useEffect(() => {
        setLoading(true)
        const notesQuery = query(
            collection(db, 'notes'),   
            where('userId', '==', user.uid)
        )

        const unsubscribe = onSnapshot(notesQuery, (querySnapshot) => {
            const notesData = querySnapshot.docs.map((doc) => ({
             ...doc.data(), id: doc.id 
            }))

            notesData.sort((a, b) => {
                const timeB = b.createdAt?.toMillis() || 0
                const timeA = a.createdAt?.toMillis() || 0
                return timeB - timeA
            })
            setNotes(notesData)
            setLoading(false)
        }, (error) => {
            console.error('Error fetching notes: ', error)
            setError('Failed to fetch notes: ' + error.message)
            setLoading(false)
        })
        return () => unsubscribe()
    }, [user.uid])


  return (
    <div>
        <div className="mb-8">
            <h1 className='text-2xl font-bold text-gray-900 mb-1'>My Notes</h1>
            <p className='text-gray-600'>Create and manage your personal notes</p>
        </div>


        <NoteForm />

        {loading && (
            <div className="flex items-center justify-center text-center mt-10">
                <StickyNote className="w-8 h-8 animate-spin text-indigo-600" />
                <span className="animate-pulse text-indigo-600">Loading notes...</span>
            </div>
        )}

        {error && (
            <div className="bg-red-50 p-4 rounded-md mb-4 text-red-700 text-sm flex items-center">
                <FileWarning className="h-5 w-5 inline mr-2" />
                <span>{error}</span>
            </div>
        )}

        {notes && notes.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4 mt-6">
                {notes.map((note) => (
                    <NoteCard key={note.id} note={note} />
                ))}
            </div>
        ) : (
            !loading && (
                <div className="text-center py-12 bg-gray-50 rounded-lg border">
                    <StickyNote className="w-12 h-12 mx-auto mb-3 text-indigo-600" />
                    <h3 className="text-lg font-medium text-gray-900 mb-1">No Notes Yet</h3>
                    <p className='text-gray-600 mb-4'> Start creating your first note!</p>
                </div>
            )
        )}

        <div className="mt-10 text-center text-gray-500">
            <p>Powered by QuickNotes</p>
        </div>

    </div>
  )
}

export default Dashboard
