
import { useEffect, useState } from "react";
import { fetchBooks } from "../api/bookApi";
import BookForm from "../components/BookForm";
import BookTable from "../components/BookTable";

function Home() {
  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);

  useEffect(() => {
    fetchBooks().then(data => {
      const formatted = data.slice(0, 5).map(b => ({
        id: b.id,
        title: b.title,
        author: `Author ${b.userId}`,
        email: "author@mail.com",
        age: 30
      }));
      setBooks(formatted);
    });
  }, []);

  const addBook = (book) => {
    setBooks(prev => [{ ...book, id: Date.now() }, ...prev]);
  };

  const updateBook = (updated) => {
    setBooks(prev =>
      prev.map(b => (b.id === updated.id ? updated : b))
    );
    setEditBook(null);
  };

  const deleteBook = (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    setBooks(prev => prev.filter(book => book.id !== id));
  };

  return (
    <div className="container home-layout">
      <BookForm
        onAdd={addBook}
        onUpdate={updateBook}
        editBook={editBook}
      />

      <div className="table-wrapper">
        <BookTable
          books={books}
          onEdit={setEditBook}
          onDelete={deleteBook}
        />
      </div>
    </div>
  );
}

export default Home;
