
import { useNavigate } from "react-router-dom";

function BookTable({ books, onEdit, onDelete }) {
  const navigate = useNavigate();

  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Author</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {books.map(book => (
          <tr key={book.id}>
            <td data-label="Title">{book.title}</td>
  <td data-label="Author">{book.author}</td>
  <td data-label="Email">{book.email}</td>
  <td data-label="Age">{book.age}</td>
  <td data-label="Actions"></td>
            <td>
              <button onClick={() => navigate(`/book/${book.id}`)}>View</button>
              <button onClick={() => onEdit(book)}>Edit</button>
              <button onClick={() => onDelete(book.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default BookTable;
