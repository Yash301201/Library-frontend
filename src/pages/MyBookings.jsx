import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaBook,
  FaBookOpen,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";
import api from "../services/api";

function MyBookings() {
  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  const userId = user?.id;
  const isUser = user?.role === "user";

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchBookings() {
      setBookings([]);
      setErrorMessage("");

      if (!isUser || userId == null) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const response = await api.get(
          `/bookings?userId=${encodeURIComponent(userId)}`
        );

        if (!Array.isArray(response.data)) {
          throw new Error("Unexpected bookings response");
        }

        // Keep only this user's bookings and show newest first.
        const userBookings = response.data
          .filter((booking) => String(booking.userId) === String(userId))
          .sort(
            (a, b) =>
              (Date.parse(b.bookingDate) || 0) -
              (Date.parse(a.bookingDate) || 0)
          );

        if (!cancelled) {
          setBookings(userBookings);
        }
      } catch (error) {
        console.error("Failed to load bookings:", error);

        if (!cancelled) {
          setErrorMessage(
            "Could not load your bookings. Check that JSON Server is running."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBookings();

    return () => {
      cancelled = true;
    };
  }, [userId, isUser, reloadCount]);

  function normalizeStatus(status) {
    return String(status || "").trim().toLowerCase();
  }

  function formatDate(value) {
    if (!value) return "Not assigned";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Not assigned";
    }

    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  const activeStatuses = ["booked", "pending", "approved", "borrowed"];

  const activeBookings = bookings.filter((booking) =>
    activeStatuses.includes(normalizeStatus(booking.status))
  ).length;

  const returnedBookings = bookings.filter(
    (booking) => normalizeStatus(booking.status) === "returned"
  ).length;

  if (!isUser || userId == null) {
    return (
      <main className="my-bookings-page">
        <h1>My Bookings</h1>
        <p>Please log in with a user account to view your bookings.</p>
        <Link to="/login">Go to Login</Link>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="my-bookings-page">
        <p role="status">Loading your bookings...</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="my-bookings-page">
        <h1>My Bookings</h1>
        <p role="alert">{errorMessage}</p>
        <button
          type="button"
          className="browse-books-btn"
          onClick={() => setReloadCount((count) => count + 1)}
        >
          Try Again
        </button>
      </main>
    );
  }

  return (
    <main className="my-bookings-page">
      <h1>
        <FaCalendarAlt aria-hidden="true" /> My Bookings
      </h1>

      <div className="booking-summary">
        <div className="summary-card">
          <FaBook aria-hidden="true" />
          <h2>Total Bookings</h2>
          <p className="summary-count">{bookings.length}</p>
        </div>

        <div className="summary-card">
          <FaBookOpen aria-hidden="true" />
          <h2>Active Bookings</h2>
          <p className="summary-count">{activeBookings}</p>
        </div>

        <div className="summary-card">
          <FaCheckCircle aria-hidden="true" />
          <h2>Returned Books</h2>
          <p className="summary-count">{returnedBookings}</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="empty-bookings">
          <FaBook size={40} aria-hidden="true" />
          <h2>No bookings yet</h2>
          <p>Explore the library and book your favorite books.</p>

          <Link to="/books" className="browse-books-btn">
            Browse Books
          </Link>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => {
            const status = normalizeStatus(booking.status);
            const statusClass = [
              ...activeStatuses,
              "returned",
              "cancelled",
              "rejected",
            ].includes(status)
              ? status
              : "unknown";

            return (
              <article className="booking-card" key={booking.id}>
                {booking.bookImage && (
                  <img
                    src={booking.bookImage}
                    alt={`Cover of ${booking.bookTitle || "book"}`}
                    className="booking-image"
                    loading="lazy"
                  />
                )}

                <div className="booking-info">
                  <h2>{booking.bookTitle || "Untitled book"}</h2>

                  <dl className="booking-details">
                    <div>
                      <dt>Booking ID</dt>
                      <dd>{booking.id}</dd>
                    </div>

                    <div>
                      <dt>Booking Date</dt>
                      <dd>{formatDate(booking.bookingDate)}</dd>
                    </div>

                    <div>
                      <dt>Loan Period</dt>
                      <dd>
                        {booking.loanPeriodDays != null
                          ? `${booking.loanPeriodDays} days`
                          : "Not assigned"}
                      </dd>
                    </div>

                    <div>
                      <dt>Issue Date</dt>
                      <dd>{formatDate(booking.issueDate)}</dd>
                    </div>

                    <div>
                      <dt>Due Date</dt>
                      <dd>{formatDate(booking.dueDate)}</dd>
                    </div>

                    <div>
                      <dt>Return Date</dt>
                      <dd>{formatDate(booking.returnDate)}</dd>
                    </div>
                  </dl>

                  <p className={`booking-status ${statusClass}`}>
                    Status: {booking.status || "Unknown"}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default MyBookings;