import { useEffect, useState } from "react";
import axios from "axios";

function Tickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/tickets/my-tickets",
        {
          headers: {
            authorization: token,
          },
        },
      );

      setTickets(res.data);
    } catch (error) {
      console.log(error);

      alert("Failed to fetch tickets");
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
      <h1>My Tickets</h1>

      {tickets.map((ticket) => (
        <div
          key={ticket._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{ticket.subject}</h3>

          <p>
            Category:
            {ticket.category}
          </p>

          <p>
            Priority:
            {ticket.priority}
          </p>

          <p>
            Status:
            {ticket.status}
          </p>

          <p>{ticket.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Tickets;
