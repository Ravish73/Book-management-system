import { FaEdit, FaTrash } from "react-icons/fa";

function BookCard({ book, deleteBook, setEditingBook }) {
  return (
    <div className="book-card">
      <h2>{book.title}</h2>

      <p>
        <strong>Author:</strong> {book.author}
      </p>

      <p>
        <strong>Genre:</strong> {book.genre}
      </p>

      <p>
        <strong>Year:</strong> {book.year}
      </p>

      <div className="actions">
        <button onClick={() => setEditingBook(book)}>
          <FaEdit /> Edit
        </button>

        <button className="delete-btn" onClick={() => deleteBook(book.id)}>
          <FaTrash /> Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;
