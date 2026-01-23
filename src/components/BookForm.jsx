import { useEffect, useState } from "react";

function BookForm({ onAdd, onUpdate, editBook }) {
  const [data, setData] = useState({
    title: "",
    author: "",
    email: "",
    age: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editBook) setData(editBook);
  }, [editBook]);

  const validate = () => {
    let e = {};

    if (!data.title.trim()) e.title = "Title required";
    if (!data.author.trim()) e.author = "Author required";

    if (!/^\S+@\S+\.\S+$/.test(data.email))
      e.email = "Invalid email";

    if (!Number.isInteger(Number(data.age)))
      e.age = "Age must be integer";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    editBook ? onUpdate(data) : onAdd(data);
    setData({ title: "", author: "", email: "", age: "" });
  };

  return (
    <form className="form" onSubmit={submit}>
      <h3>{editBook ? "Edit Book" : "Add Book"}</h3>

      <input placeholder="Title"
        value={data.title}
        onChange={e => setData({ ...data, title: e.target.value })}
      />
      {errors.title && <span>{errors.title}</span>}

      <input placeholder="Author"
        value={data.author}
        onChange={e => setData({ ...data, author: e.target.value })}
      />
      {errors.author && <span>{errors.author}</span>}

      <input placeholder="Email"
        value={data.email}
        onChange={e => setData({ ...data, email: e.target.value })}
      />
      {errors.email && <span>{errors.email}</span>}

      <input placeholder="Age"
        value={data.age}
        onChange={e => setData({ ...data, age: e.target.value })}
      />
      {errors.age && <span>{errors.age}</span>}

      <button>{editBook ? "Update" : "Add"}</button>
    </form>
  );
}

export default BookForm;
