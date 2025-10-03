// src/components/NoteList.js
import React, { useEffect, useState } from "react";
import { fetchNotes, deleteNote } from "../services/api";

function NoteList() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    const data = await fetchNotes();
    setNotes(data);
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    loadNotes();
  };

  return (
    <div className="note-list">
      <h2>All Notes</h2>
      <ul>
        {notes.map((note) => (
          <li key={note._id}>
            <p><strong>ID:</strong> {note._id}</p>
            <p><strong>Title:</strong> {note.title}</p>
            <p><strong>Content:</strong> {note.content}</p>
            <button onClick={() => handleDelete(note._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NoteList;
