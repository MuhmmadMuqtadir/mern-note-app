import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NoteList from "./components/NoteList";
import AddNote from "./components/AddNote";
import UpdateNote from "./components/UpdateNote";
import DeleteNote from "./components/DeleteNote";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app">
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/add">Add Note</Link> |{" "}
          <Link to="/update">Update Note</Link> |{" "}
          <Link to="/delete">Delete Note</Link>
        </nav>

        <Routes>
          <Route path="/" element={<NoteList />} />
          <Route path="/add" element={<AddNote />} />
          <Route path="/update" element={<UpdateNote />} />
          <Route path="/delete" element={<DeleteNote />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
