import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function getBook() {
      setBook(null);
      setErrorMessage("");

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

          {book.image && (
            <img
              className="details-cover"
              src={book.image}
              alt={`Cover of ${book.title}`}
            />
          )}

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