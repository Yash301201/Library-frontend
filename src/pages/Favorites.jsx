import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";

function Favorites() {

  const favorites = useSelector(
    state => state.favorites
  );

  return (
    <div className="favorites-container">

      <h1>My Favorite Books</h1>

      {favorites.length === 0 ? (
        <p className="empty-favorites">
          No favorite books added.
        </p>
      ) : (
        <div className="favorites-grid">

          {favorites.map(book => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default Favorites;