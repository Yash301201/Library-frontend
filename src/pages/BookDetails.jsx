import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    async function getBook() {
      setBook(null);
      setErrorMessage("");
      setImageFailed(false);

      try {
        const response = await api.get(`/books/${id}`);
        setBook(response.data);
      } catch (error) {
        console.error(error);
        setErrorMessage("Could not load the book.");
      }
    }

    getBook();
  }, [id]);

  return (
    <main className="details">
      <Link to="/books">Back to Books</Link>

      {errorMessage && <p role="alert">{errorMessage}</p>}
      {!book && !errorMessage && <p>Loading book details...</p>}

      {book && (
        <>
          <h1>{book.title}</h1>

          <img
            className="details-cover"
            src={imageFailed || !book.image ? "/book-covers/default-book.svg" : book.image}
            alt={imageFailed || !book.image ? "Book cover unavailable" : `Cover of ${book.title}`}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
          />

          <p>{book.description}</p>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Category:</strong> {book.category}</p>
          <p><strong>Language:</strong> {book.language}</p>
          <p><strong>Shelf Location:</strong> {book.shelfLocation}</p>
          <p>
            <strong>Availability:</strong>{" "}
            {book.availableCopies} of {book.totalCopies} copies available
          </p>
          <p><strong>Loan Period:</strong> {book.loanPeriodDays} days</p>
        </>
      )}
    </main>
  );
}

export default BookDetails;