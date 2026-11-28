import { Link } from "react-router-dom";
import libraryImage from "../assets/library.svg";

function Home() {

  return (
    <main className="library-home">

      {/* Hero Section */}

      <section className="library-hero">

        <div className="hero-content">

          <span>YOUR DIGITAL LIBRARY</span>

          <h1>Discover. Read. Explore.</h1>

          <p>
            Explore a world of knowledge, discover your
            next favorite book, and manage your reading
            collection in one place.
          </p>

          <div className="hero-buttons">

            <Link to="/books" className="browse-btn">
              Browse Books
            </Link>

            <Link to="/favorites" className="explore-btn">
              My Favorites
            </Link>

          </div>

        </div>

        <img
          src={libraryImage}
          alt="Library reading room"
        />

      </section>

      {/* Categories Section */}

      <section className="home-section">

        <h2>Explore Book Categories</h2>

        <div className="category-grid">

          <div className="category-card">
            <span>📚</span>
            <h3>Fiction</h3>
            <p>Discover imaginary worlds.</p>
          </div>

          <div className="category-card">
            <span>💻</span>
            <h3>Programming</h3>
            <p>Build your technical skills.</p>
          </div>

          <div className="category-card">
            <span>🌱</span>
            <h3>Self-Help</h3>
            <p>Learn and grow every day.</p>
          </div>

          <div className="category-card">
            <span>✍️</span>
            <h3>Autobiography</h3>
            <p>Explore inspiring lives.</p>
          </div>

        </div>

      </section>

      {/* Features Section */}

      <section className="home-section">

        <h2>Everything You Need in One Place</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <span>🔍</span>
            <h3>Smart Search</h3>
            <p>Find books by title or author.</p>
          </div>

          <div className="feature-card">
            <span>❤️</span>
            <h3>Save Favorites</h3>
            <p>Build your personal reading list.</p>
          </div>

          <div className="feature-card">
            <span>📖</span>
            <h3>Book Availability</h3>
            <p>Check available book copies.</p>
          </div>

          <div className="feature-card">
            <span>📋</span>
            <h3>Easy Management</h3>
            <p>Add, edit and manage books.</p>
          </div>

        </div>

      </section>

      {/* Reading Section */}

      <section className="reading-section">

        <h2>Every book opens a new world.</h2>

        <p>Start your reading journey today.</p>

        <Link to="/books" className="browse-btn">
          Explore Collection
        </Link>

      </section>

      {/* Footer */}

      <footer className="library-footer">

        <h3>Library Management System</h3>

        <p>Discover Knowledge. Inspire Learning.</p>

        <p>© 2026 Library Management System</p>

      </footer>

    </main>
  );
}

export default Home;
