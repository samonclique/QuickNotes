import React from 'react'
import { doc, getDoc, deleteDoc } from 'firebase/firestore'
import { db } from '../../firebaseconfig.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useEffect, useState } from 'react'
import { Trash2 } from 'lucide-react'

function NoteCard({note}) {
    const [ deleting, setDeleting ] = useState(false)
    const [ confirmDelete, setConfirmDelete ] = useState(false)
    const noteDocRef = doc(db, 'notes', note.id)

    // Function to handle deletion of the note
    // If confirmDelete is true, it will delete the note
    const handleDelete = async () => {
        if (!confirmDelete) {
            setConfirmDelete(true)
            setTimeout(() => {
                setConfirmDelete(false)
            }, 3000) // Reset confirmDelete after 3 seconds
            return
        }
            try {
                setDeleting(true)
                await deleteDoc(noteDocRef)
                console.log('Note deleted successfully')
            } catch (err) {
                console.error('Failed to delete note: ', err.message)
                setConfirmDelete(false)
            } finally {
                setDeleting(false)
            }
        } 
    

    


    // Function to format the date from Firestore timestamp
    // It converts the timestamp to a human-readable format
    const formDate = (timestamp) => {
        if (!timestamp) return 'Just Now'
        const date = new Date(timestamp.seconds * 1000)
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    
    
  return (
    <div className='bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200'>
      <div className='p-4'>
        <div className='flex justify-between items-start mb-2'>
            <h3 className='text-lg font-medium text-gray-900 line-clamp-1'>
                {note.title}
            </h3>
            <button disabled={deleting} onClick={handleDelete} className={`text-sm flex item-center justify-center p-1 rounded-full transition-colors ${confirmDelete ? 'bg-red-400 text-red-600' : 'text-gray-400 hover:text-red-500 hover:bg-red-50'}`}>
                {confirmDelete ? 'Are you sure?' : <Trash2 className="w-5 h-5" />}

            </button>
        </div>
        <div className="text-sm text-gray-500 mb-2">
            {note.content || <span>No content</span>}
        </div>
        <div className="text-xs text-gray-400">
            {formDate(note.createdAt)}
        </div>
      </div>
    </div>
  )
}

export default NoteCard
