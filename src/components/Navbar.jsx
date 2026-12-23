
import { Link } from "react-router-dom";
import { getShopUser } from "../services/shop";
import { useSelector } from "react-redux";

import {
  FaHome,
  FaBook,
  FaHeart,
  FaUser,
  FaSignInAlt,
  FaSignOutAlt,
  FaPlus,
  FaTachometerAlt
} from "react-icons/fa";

function Navbar() {

  const user = getShopUser();

  const isAdmin = user?.role === "admin";
  const isUser = user?.role === "user";

  const favorites = useSelector(
    state => state.favorites
  );

  return (
    <nav>

      {/* Home */}
      <Link to="/">
        <FaHome /> Home
      </Link>

      {/* Admin Dashboard */}
      {isAdmin && (
        <Link to="/admin">
          <FaTachometerAlt /> Dashboard
        </Link>
      )}

      {/* User Dashboard */}
      {isUser && (
        <Link to="/user-dashboard">
          <FaTachometerAlt /> Dashboard
        </Link>
      )}

      {/* Books */}
      <Link to="/books">
        <FaBook /> Books
      </Link>

      {/* Admin Only */}
      {isAdmin && (
        <Link to="/add-book">
          <FaPlus /> Add Book
        </Link>
      )}

      {/* User Only */}
      {isUser && (
        <Link to="/favorites">
          <FaHeart /> Favorites ({favorites.length})
        </Link>
      )}

      {/* Guest Only */}
      {!user && (
        <>
          <Link to="/register">
            <FaUser /> Register
          </Link>

          <Link to="/login">
            <FaSignInAlt /> Login
          </Link>
        </>
      )}

      {/* Admin and User */}
      {user && (
        <Link to="/logout">
          <FaSignOutAlt /> Logout
        </Link>
      )}

    </nav>
  );
}

export default Navbar;
