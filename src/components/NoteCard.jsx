import React, { useState } from "react";
import { analyzeText } from "../utils/aiAnalysis";

export default function NoteCard({ note, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [loading, setLoading] = useState(false);

  const handleAI = async () => {
    setLoading(true);
    const analysis = await analyzeText(note.content);
    onUpdate(note.id, { ...note, ...analysis });
    setLoading(false);
  };

  const handleSave = () => {
    onUpdate(note.id, { ...note, title, content });
    setIsEditing(false);
  };

  return (
    <div className="bg-gray-400 rounded-xl shadow-md p-4 flex flex-col gap-2 ">
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded-md"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border p-2 rounded-md"
          />
          <button
            onClick={handleSave}
            className="bg-green-500 text-white py-1 rounded-md hover:bg-green-600"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <h2 className="text-lg font-semibold ">{note.title}</h2>
          <p className="text-gray-900">{note.content}</p>
          <span className="text-sm text-blue-500 font-medium">#{note.tag}</span>

          {note.summary && (
            <div className="bg-gray-50 p-2 mt-2 rounded-md">
              <p className="text-sm italic">🧠 Summary: {note.summary}</p>
              <p className="text-sm">🎭 Tone: {note.tone}</p>
            </div>
          )}

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-yellow-400 text-white px-3 py-1 rounded-md hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(note.id)}
              className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
            >
              Delete
            </button>
            <button
              onClick={handleAI}
              disabled={loading}
              className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
            >
              {loading ? "Analyzing..." : "AI Analyze"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
