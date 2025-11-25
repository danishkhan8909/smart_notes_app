import React, { useState } from "react";

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("Personal");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Please fill all fields!");
    const newNote = {
      id: Date.now(),
      title,
      content,
      tag,
      createdAt: new Date().toLocaleString(),
      summary: "",
      tone: "",
    };
    onAdd(newNote);
    setTitle("");
    setContent("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-xl shadow-md flex flex-col gap-3"
    >
      <input
        type="text"
        placeholder="Note title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded-md"
      />
      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border p-2 rounded-md"
      />
      <select
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        className="border p-2 rounded-md"
      >
        <option>Personal</option>
        <option>Work</option>
        <option>Ideas</option>
      </select>
      <button className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-600">
        Add Note
      </button>
    </form>
  );
}
