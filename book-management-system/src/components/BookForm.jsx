import { useState, useEffect } from "react";

function BookForm({ addBook, updateBook, editingBook, setEditingBook }) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
  });

  useEffect(() => {
    if (editingBook) {
      setFormData(editingBook);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.author) {
      alert("Please fill all required fields");
      return;
    }

    if (editingBook) {
      updateBook(editingBook.id, formData);
      setEditingBook(null);
    } else {
      addBook(formData);
    }

    setFormData({
      title: "",
      author: "",
      genre: "",
      year: "",
    });
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Book Title"
        value={formData.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="author"
        placeholder="Author"
        value={formData.author}
        onChange={handleChange}
      />

      <input
        type="text"
        name="genre"
        placeholder="Genre"
        value={formData.genre}
        onChange={handleChange}
      />

      <input
        type="text"
        name="year"
        placeholder="Publication Year"
        value={formData.year}
        onChange={handleChange}
      />

      <button type="submit">{editingBook ? "Update Book" : "Add Book"}</button>
    </form>
  );
}

export default BookForm;
