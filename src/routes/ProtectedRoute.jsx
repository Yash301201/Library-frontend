import { Navigate } from "react-router-dom";
import { getShopUser } from "../services/shop";

function ProtectedRoute({ children, role }) {

  const user = getShopUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/books" replace />;
  }

  return children;
}

export default ProtectedRoute;