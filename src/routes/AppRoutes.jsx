import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Books from "../pages/Books";
import BookDetails from "../pages/BookDetails";
import AddBook from "../pages/AddBook";
import EditBook from "../pages/EditBook";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import AdminDashboard from "../pages/AdminDashboard";
import Favorites from "../pages/Favorites";
import UserDashboard from "../pages/UserDashboard";
import MyBookings from "../pages/MyBookings";

import {
  Cart,
  Checkout,
  OrderSuccess,
  MyOrders,
} from "../pages/ShopPages";

import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  function userPage(page) {
    return (
      <ProtectedRoute role="user">
        {page}
      </ProtectedRoute>
    );
  }

  function adminPage(page) {
    return (
      <ProtectedRoute role="admin">
        {page}
      </ProtectedRoute>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />

      <Route path="/books" element={<Books />} />

      <Route
        path="/books/:id"
        element={
          <ProtectedRoute>
            <BookDetails />
          </ProtectedRoute>
        }
      />

      <Route path="/add-book" element={adminPage(<AddBook />)} />
      <Route path="/edit-book/:id" element={adminPage(<EditBook />)} />
      <Route path="/admin" element={adminPage(<AdminDashboard />)} />

      <Route path="/favorites" element={userPage(<Favorites />)} />

      <Route
        path="/user-dashboard"
        element={userPage(<UserDashboard />)}
      />

      <Route path="/my-bookings" element={userPage(<MyBookings />)} />
      <Route path="/cart" element={userPage(<Cart />)} />
      <Route path="/checkout" element={userPage(<Checkout />)} />

      <Route
        path="/order-success/:id"
        element={userPage(<OrderSuccess />)}
      />

      <Route path="/my-orders" element={userPage(<MyOrders />)} />

      <Route path="*" element={<h1>Page not found</h1>} />
    </Routes>
  );
}

export default AppRoutes;