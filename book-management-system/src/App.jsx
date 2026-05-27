import { useEffect, useState } from "react";
import API from "./services/api";

import BookForm from "./components/BookForm";
import BookCard from "./components/BookCard";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";

import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    try {
      setLoading(true);

      const response = await API.get("/books");

      setBooks(response.data);
    } catch (error) {
      setError("Failed to fetch books");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = async (book) => {
    try {
      const response = await API.post("/books", book);

      setBooks([...books, response.data]);
    } catch (error) {
      setError("Failed to add book");
    }
  };

  const updateBook = async (id, updatedBook) => {
    try {
      await API.put(`/books/${id}`, updatedBook);

      const updatedList = books.map((book) =>
        book.id === id ? updatedBook : book,
      );

      setBooks(updatedList);
    } catch (error) {
      setError("Failed to update book");
    }
  };

  const deleteBook = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/books/${id}`);

      const filteredBooks = books.filter((book) => book.id !== id);

      setBooks(filteredBooks);
    } catch (error) {
      setError("Failed to delete book");
    }
  };

  const filteredBooks = books
    .filter(
      (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()),
    )
    .filter((book) => (genre === "All" ? true : book.genre === genre));

  return (
    <div className="container">
      <h1>Book Management System</h1>

      <BookForm
        addBook={addBook}
        updateBook={updateBook}
        editingBook={editingBook}
        setEditingBook={setEditingBook}
      />

      <div className="toolbar">
        <SearchBar search={search} setSearch={setSearch} />

        <Filter genre={genre} setGenre={setGenre} />
      </div>

      {loading && <h2>Loading...</h2>}

      {error && <h2>{error}</h2>}

      <div className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              deleteBook={deleteBook}
              setEditingBook={setEditingBook}
            />
          ))
        ) : (
          <p>No books found</p>
        )}
      </div>
    </div>
  );
}

export default App;
