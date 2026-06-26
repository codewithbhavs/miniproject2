import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

function Home() {
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:5000/notes");
      setNotes(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <NoteForm fetchNotes={fetchNotes} />

        <h2>My Notes</h2>

        {notes.length === 0 ? (
          <p>No Notes Available</p>
        ) : (
          notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              fetchNotes={fetchNotes}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Home;