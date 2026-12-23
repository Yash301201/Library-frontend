import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import api from "../services/api";
import { getShopUser } from "../services/shop";

function UserDashboard() {

  const user = getShopUser();

  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const favorites = useSelector(
    state => state.favorites
  );

  useEffect(() => {

    async function getBooks() {
      try {
        const response = await api.get("/books");
        setBooks(response.data);
      } catch (error) {
        console.log(error);
        setError("Failed to load books");
      } finally {
        setLoading(false);
      }
    }

    getBooks();

  }, []);

  const totalBooks = books.length;

  const availableBooks = books.filter(
    book => book.availableCopies > 0
  ).length;

  const totalFavorites = favorites.length;

  if (loading) {
    return <main className="user-dashboard"><p role="status">Loading dashboard...</p></main>;
  }

  return (
    <main className="user-dashboard">

      <h1>User Dashboard</h1>

      <h2>Welcome, {user?.name}!</h2>

      <p>Explore books and discover your next favorite.</p>

      {error && (
        <p className="error-message">{error}</p>
      )}

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>📚 Total Books</h3>
          <h2>{totalBooks}</h2>
        </div>

        <div className="dashboard-card">
          <h3>📖 Available Books</h3>
          <h2>{availableBooks}</h2>
        </div>

        <div className="dashboard-card">
          <h3>❤️ My Favorites</h3>
          <h2>{totalFavorites}</h2>
        </div>

      </div>

      <h2>Quick Actions</h2>

      <div className="user-actions">

        <Link to="/books" className="add-btn">
          Browse Books
        </Link>

        <Link to="/favorites" className="add-btn">
          My Favorites
        </Link>

      </div>

    </main>
  );
}

export default UserDashboard;