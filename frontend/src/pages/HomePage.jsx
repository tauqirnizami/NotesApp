import React, { useEffect, useState } from 'react'
import NavBar from '../components/NavBar'
import RateLimitedUI from '../components/RateLimitedUi';
import axios from "axios"
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import NotesNotFound from '../components/NotesNotFound';

const HomePage = () => {
    const [isRateLimited, setIsRateLimited] = useState(false);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const res = await axios.get("http://localhost:5001/api/notes");
                setNotes(res.data)
                setIsRateLimited(false);
                // const data = await res.json();
                console.log(res.data);
            } catch (error) {
                console.log("Error retrieving data");
                if (error.response?.status === 429) {
                    setIsRateLimited(true)
                } else {
                    toast.error("Failed to load the notes")
                }
            } finally {
                setLoading(false);
            }
        }

        fetchNotes();
    }, [])

    return (
        <div className='min-h-screen'>
            <NavBar />

            {isRateLimited && <RateLimitedUI />}

            <div className='max-w-7xl mx-auto p-4 mt-6'>
                {loading && <div className='text-center text-primary py-10'>Loading Notes...</div>}

                {notes.length == 0 && !isRateLimited && <NotesNotFound />}

                {notes.length > 0 && !isRateLimited && (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2'>
                        {notes.map((note) => (
                            <NoteCard key={note.id} note={note} setNotes={setNotes}/>
                            // <div>
                            //     {note.title} | {note.content}
                            // </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default HomePage