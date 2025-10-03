import React, { useState } from "react";
import { updateNote } from "../services/api";  // ✅ named import

function UpdateNote() {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateNote(id, { title, content });
    alert("Note updated successfully!");
  };

  return (
    <div>
      <h2>Update Note</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          placeholder="Note ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <input
          type="text"
          placeholder="New Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="New Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Update Note</button>
      </form>
    </div>
  );
}

export default UpdateNote;
