import React, { useState } from "react";
import { deleteNote } from "../services/api";  // ✅ named import

function DeleteNote() {
  const [id, setId] = useState("");

  const handleDelete = async (e) => {
    e.preventDefault();
    await deleteNote(id);
    setId("");
    alert("Note deleted successfully!");
  };

  return (
    <div>
      <h2>Delete Note</h2>
      <form onSubmit={handleDelete}>
        <input
          type="text"
          placeholder="Note ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
        <button type="submit">Delete Note</button>
      </form>
    </div>
  );
}

export default DeleteNote;
