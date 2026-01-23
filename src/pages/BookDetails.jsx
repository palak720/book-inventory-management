import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchBookById } from "../api/bookApi";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetchBookById(id).then(data => setBook(data));
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div className="details">
      <h3>{book.title}</h3>
      <p><b>Author:</b> Author {book.userId}</p>
      <p><b>Published:</b> 2023</p>
      <p><b>Publisher:</b> Open Library</p>
      <p><b>Overview:</b> {book.body}</p>
    </div>
  );
}

export default BookDetails;
