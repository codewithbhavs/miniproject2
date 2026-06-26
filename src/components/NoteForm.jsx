import { useState } from "react";
import axios from "axios";

function NoteForm({ fetchNotes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/notes",
        {
          title,
          content,
        }
      );

      setMessage(response.data.message);

      setTitle("");
      setContent("");

      fetchNotes();
    } catch (error) {
      console.log(error);
      setMessage("Failed to Add Note");
    }
  };

  return (
    <div>
      <h2>Add Note</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <textarea
          placeholder="Enter Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">
          Submit
        </button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default NoteForm;