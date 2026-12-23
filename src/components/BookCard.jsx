import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import {
  FaEye,
  FaEdit,
  FaTrash,
  FaHeart,
  FaRegHeart,
  FaCalendarCheck,
  FaShoppingCart,
} from "react-icons/fa";

import {
  addFavorite,
  removeFavorite,
} from "../features/favoritesSlice";

import {
  addToCart,
  getShopUser,
  getPrice,
  money,
} from "../services/shop";

function BookCard({
  book,
  onDelete,
  isAdmin,
  onReserve,
  isBooking,
  bookingInProgress,
}) {
  const user = getShopUser();
  const isUser = user?.role === "user";

  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);

  const isFavorite = favorites.some(
    (item) => String(item.id) === String(book.id)
  );

  const [imageFailed, setImageFailed] = useState(false);
  const isAvailable = Number(book.availableCopies) > 0;

  function handleFavorite() {
    if (isFavorite) {
      dispatch(removeFavorite(book.id));
      toast.info("Removed from favorites");
    } else {
      dispatch(addFavorite(book));
      toast.success("Added to favorites");
    }
  }

  function handleAddToCart() {
    try {
      addToCart(book);
      toast.success(`${book.title} added to cart`);
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <article className="card library-book-card">
      {book.image && (
        <img
          className="book-cover"
          src={imageFailed || !book.image ? "/book-covers/default-book.svg" : book.image}
          alt={imageFailed || !book.image ? "Book cover unavailable" : `Cover of ${book.title}`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      )}

      <div className="book-card-body">
        <h3>{book.title}</h3>

        <p>Author: {book.author}</p>

        <p>Category: {book.category || "General"}</p>

        <p>
          Library availability:{" "}
          {isAvailable
            ? `${book.availableCopies} of ${book.totalCopies} copies`
            : "Currently unavailable"}
        </p>

        <p>
          Demo purchase price:{" "}
          <strong>{money(getPrice(book))}</strong>
        </p>

        <div className="book-card-actions">
          <Link to={`/books/${book.id}`}>
            <FaEye aria-hidden="true" />
            View Details
          </Link>

          {isAdmin && onDelete && (
            <>
              <Link to={`/edit-book/${book.id}`}>
                <FaEdit aria-hidden="true" />
                Edit
              </Link>

              <button
                type="button"
                onClick={() => onDelete(book.id)}
              >
                <FaTrash aria-hidden="true" />
                Delete
              </button>
            </>
          )}

          {isUser && onReserve && (
            <button
              type="button"
              className="book-now-btn"
              disabled={bookingInProgress || !isAvailable}
              onClick={() => onReserve(book)}
            >
              <FaCalendarCheck aria-hidden="true" />

              {!isAvailable
                ? "Unavailable"
                : isBooking
                  ? "Booking..."
                  : "Book Now"}
            </button>
          )}

          {isUser && (
            <>
              <button
                type="button"
                className="add-cart-btn"
                onClick={handleAddToCart}
              >
                <FaShoppingCart aria-hidden="true" />
                Add to Cart
              </button>

              <Link to="/cart" className="view-cart-btn">
                <FaShoppingCart aria-hidden="true" />
                View Cart
              </Link>

              <button
                type="button"
                className="favorite-btn"
                onClick={handleFavorite}
                aria-pressed={isFavorite}
              >
                {isFavorite ? (
                  <>
                    <FaHeart color="red" aria-hidden="true" />
                    Remove Favorite
                  </>
                ) : (
                  <>
                    <FaRegHeart aria-hidden="true" />
                    Add Favorite
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default BookCard;