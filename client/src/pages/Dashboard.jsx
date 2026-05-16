import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("http://localhost:5000/api/books/my-books", {
        headers: {
          authorization: token,
        },
      });

      setBooks(res.data);
    } catch (error) {
      console.log(error);

      alert("Failed to fetch books");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <button
        onClick={() => {
          localStorage.removeItem("token");

          window.location.href = "/";
        }}
      >
        Logout
      </button>
      <br />
      <br />

      <a href="/dashboard">Dashboard</a>

      <br />

      <a href="/tickets">Tickets</a>

      <br />
      <br />
      <h1>My Books</h1>

      {books.map((book) => (
        <div
          key={book._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{book.title}</h3>

          <p>Genre: {book.genre}</p>

          <p>Status: {book.status}</p>

          <p>Royalty Earned: ₹{book.total_royalty_earned}</p>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
