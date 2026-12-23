
import { useEffect, useState } from "react";
import api from "../services/api";
import { getShopUser } from "../services/shop";
import BookCard from "../components/BookCard";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Books() {

  const user = getShopUser();

  const isAdmin = user?.role === "admin";
  const isUser = user?.role === "user";

  // Book States
  const [books, setBooks] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Booking State
  const [bookingId, setBookingId] = useState(null);

  // Search, Filter and Sort States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("");

  // Fetch Books
  useEffect(() => {

    async function getBooks() {

      try {

        const response = await api.get("/books");

        setBooks(response.data);

      } catch (error) {

        console.error(error);

        setErrorMessage("Could not load books.");

        toast.error("Failed to load library data");

      } finally {
        setLoading(false);
      }
    }

    getBooks();

  }, []);


  // Delete Book - Admin Only
  async function handleDelete(id) {

    if (!isAdmin) {

      toast.error("Only admins can delete books");
      return;

    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {

      const response = await api.get(
        `/bookings?bookId=${id}`
      );

      const activeBooking = response.data.some(
        item =>
          ["Booked", "Pending", "Approved", "Borrowed"]
            .includes(item.status)
      );

      if (activeBooking) {

        toast.warning(
          "Cannot delete a book with active bookings"
        );

        return;

      }

      await api.delete(`/books/${id}`);

      setBooks(previousBooks =>
        previousBooks.filter(book => book.id !== id)
      );

      toast.success("Book deleted successfully!");

    } catch (error) {

      console.error(error);

      toast.error("Failed to delete book");

    }
  }


  // Book Reservation - User Only
  async function handleReserve(book) {

    if (!isUser || bookingId !== null) {
      return;
    }

    setBookingId(book.id);

    try {

      // Fetch latest book information
      const response = await api.get(
        `/books/${book.id}`
      );

      const latestBook = response.data;

      // Convert available copies into number
      const availableCopies =
        Number(latestBook.availableCopies);

      // Check available copies
      if (
        !Number.isInteger(availableCopies) ||
        availableCopies <= 0
      ) {

        setBooks(previousBooks =>
          previousBooks.map(item =>
            item.id === book.id
              ? latestBook
              : item
          )
        );

        toast.warning(
          "This book is currently unavailable"
        );

        return;

      }

      // Create a new booking
      const newBooking = {

        userId: user.id,
        userName: user.name,

        bookId: book.id,
        bookTitle: latestBook.title,
        bookImage: latestBook.image,

        bookingDate: new Date().toISOString(),

        loanPeriodDays:
          Number(latestBook.loanPeriodDays) || 14,

        issueDate: null,
        dueDate: null,
        returnDate: null,

        status: "Booked"

      };

      // Save booking in database
      const savedBooking = await api.post(
        "/bookings",
        newBooking
      );

      // Reduce available copies by one
      const updatedCopies = availableCopies - 1;

      try {

        await api.patch(`/books/${book.id}`, {
          availableCopies: updatedCopies
        });

      } catch (error) {

        // Remove booking if stock update fails
        await api.delete(
          `/bookings/${savedBooking.data.id}`
        );

        throw error;

      }

      // Update book availability on frontend
      setBooks(previousBooks =>

        previousBooks.map(item =>

          item.id === book.id
            ? {
                ...item,
                availableCopies: updatedCopies
              }
            : item

        )
      );

      // Success Notification
      toast.success(
        `${latestBook.title} booked successfully!`
      );

    } catch (error) {

      console.error(error);

      toast.error(
        "Booking failed. Check your bookings before retrying."
      );

    } finally {

      setBookingId(null);

    }
  }


  // Get Unique Categories
  const categories = [
    ...new Set(
      books.map(book => book.category).filter(Boolean)
    )
  ];


  // Search and Filter
  const filteredBooks = books.filter(book => {

    const searchMatch =
      book.title.toLowerCase().includes(
        search.toLowerCase()
      ) ||
      book.author.toLowerCase().includes(
        search.toLowerCase()
      );

    const categoryMatch =
      category === "All" ||
      book.category === category;

    const availabilityMatch =
      availability === "All" ||
      (
        availability === "Available" &&
        Number(book.availableCopies) > 0
      ) ||
      (
        availability === "Borrowed" &&
        Number(book.availableCopies) === 0
      );

    return (
      searchMatch &&
      categoryMatch &&
      availabilityMatch
    );

  });


  // Sorting
  let finalBooks = [...filteredBooks];

  // Title A to Z
  if (sort === "az") {

    finalBooks.sort(
      (a, b) => a.title.localeCompare(b.title)
    );

  }

  // Title Z to A
  if (sort === "za") {

    finalBooks.sort(
      (a, b) => b.title.localeCompare(a.title)
    );

  }

  // Most Available Copies
  if (sort === "high") {

    finalBooks.sort(
      (a, b) =>
        (Number(b.availableCopies) || 0) -
        (Number(a.availableCopies) || 0)
    );

  }

  // Least Available Copies
  if (sort === "low") {

    finalBooks.sort(
      (a, b) =>
        (Number(a.availableCopies) || 0) -
        (Number(b.availableCopies) || 0)
    );

  }


  return (

    <main>

      <h1>Book Catalog</h1>

      {/* Add Book - Admin Only */}

      {isAdmin && (

        <Link to="/add-book" className="add-btn">
          + Add Book
        </Link>

      )}

      <div className="book-filters">

        {/* Search */}

        <input
          type="text"
          aria-label="Search by title or author"
          placeholder="Search by title or author"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* Category Filter */}

        <select
          aria-label="Filter books by category"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >

          <option value="All">
            All Categories
          </option>

          {categories.map(item => (

            <option key={item} value={item}>
              {item}
            </option>

          ))}

        </select>

        {/* Availability Filter */}

        <select
          aria-label="Filter books by availability"
          value={availability}
          onChange={e => setAvailability(e.target.value)}
        >

          <option value="All">
            All Availability
          </option>

          <option value="Available">
            Available Books
          </option>

          <option value="Borrowed">
            No Copies Available
          </option>

        </select>

        {/* Sorting */}

        <select
          aria-label="Sort books"
          value={sort}
          onChange={e => setSort(e.target.value)}
        >

          <option value="">
            Sort Books
          </option>

          <option value="az">
            Title A to Z
          </option>

          <option value="za">
            Title Z to A
          </option>

          <option value="high">
            Most Available Copies
          </option>

          <option value="low">
            Least Available Copies
          </option>

        </select>

      </div>

      {!loading && !errorMessage && books.length > 0 && (
        <p className="book-results" aria-live="polite">
          Showing {finalBooks.length} of {books.length} books
        </p>
      )}

      {/* Display Books */}

      <div className="books">

        {loading ? (
          <p role="status">Loading books...</p>
        ) : errorMessage ? (
          <p role="alert">{errorMessage}</p>
        ) : finalBooks.length === 0 ? (

          <p>No matching books found.</p>

        ) : (

          finalBooks.map(book => (

            <BookCard

              key={book.id}

              book={book}

              isAdmin={isAdmin}

              onDelete={
                isAdmin ? handleDelete : undefined
              }

              onReserve={
                isUser ? handleReserve : undefined
              }

              isBooking={bookingId === book.id}

              bookingInProgress={bookingId !== null}

            />

          ))

        )}

      </div>

    </main>

  );
}

export default Books;
