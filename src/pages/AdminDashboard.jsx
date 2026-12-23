import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import { getShopUser } from "../services/shop";

function AdminDashboard() {

  const user = getShopUser();

  const [books, setBooks] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch books and users
  useEffect(() => {

    async function getDashboardData() {

      try {

        const [booksResponse, usersResponse] = await Promise.all([
          api.get("/books"),
          api.get("/users")
        ]);

        setBooks(booksResponse.data);
        setUsers(usersResponse.data);

      } catch (error) {

        console.log(error);
        setError("Failed to load dashboard data");

      } finally {
        setLoading(false);
      }
    }

    getDashboardData();

  }, []);

  // Total book titles
  const totalBooks = books.length;

  // Total book copies
  const totalCopies = books.reduce(
  (total, book) => total + (Number(book.totalCopies) || 0), 0
);

  // Available book copies
  const availableCopies = books.reduce(
  (total, book) => total + (Number(book.availableCopies) || 0), 0
);

  // Borrowed book copies
  const borrowedCopies = totalCopies - availableCopies;

  // Total registered users excluding admins
  const totalUsers = users.filter(
    user => user.role === "user"
  ).length;

  if (loading) {
    return <main className="admin-dashboard"><p role="status">Loading dashboard...</p></main>;
  }

  return (

    <main className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <p>Manage your library efficiently.</p>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>📚 Total Books</h3>
          <h2>{totalBooks}</h2>
        </div>

        <div className="dashboard-card">
          <h3>📖 Total Copies</h3>
          <h2>{totalCopies}</h2>
        </div>

        <div className="dashboard-card">
          <h3>✅ Available Copies</h3>
          <h2>{availableCopies}</h2>
        </div>

        <div className="dashboard-card">
          <h3>📕 Borrowed Copies</h3>
          <h2>{borrowedCopies}</h2>
        </div>

        <div className="dashboard-card">
          <h3>👥 Registered Users</h3>
          <h2>{totalUsers}</h2>
        </div>

      </div>

      <h2>Quick Actions</h2>

      <div className="admin-actions">

        <Link to="/books" className="add-btn">
          Manage Books
        </Link>

        <Link to="/add-book" className="add-btn">
          + Add New Book
        </Link>

      </div>

    </main>
  );
}

export default AdminDashboard;