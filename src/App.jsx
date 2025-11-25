import React, { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => setNotes([...notes, note]);
  const deleteNote = (id) => setNotes(notes.filter((n) => n.id !== id));
  const updateNote = (id, updated) =>
    setNotes(notes.map((n) => (n.id === id ? updated : n)));

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.tag.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">
        📝 Smart Notes App
      </h1>

      {/* Two-column layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Side — Search + Add Note */}
        <div className="lg:w-1/3 bg-white shadow-md rounded-xl p-5 h-fit">
          <SearchBar search={search} setSearch={setSearch} />
          <div className="mt-3">
            <NoteForm onAdd={addNote} />
          </div>
        </div>

        {/* Right Side — Notes Display */}
        <div className="lg:w-2/3">
          {filteredNotes.length === 0 ? (
            <p className="text-gray-600 text-center mt-10">
              No notes found. Add one to get started!
            </p>
          ) : (
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onDelete={deleteNote}
                  onUpdate={updateNote}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
