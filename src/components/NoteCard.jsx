import axios from "axios";

function NoteCard({ note, fetchNotes }) {
  const deleteNote = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/notes/${note._id}`
      );

      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px 0",
      }}
    >
      <h3>{note.title}</h3>
      <p>{note.content}</p>

      <button onClick={deleteNote}>
        Delete
      </button>
    </div>
  );
}

export default NoteCard;