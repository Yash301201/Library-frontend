import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove logged-in library user
    localStorage.removeItem("user");

    // Redirect to login page
    navigate("/login", { replace: true });

    // Refresh to update Navbar
    window.location.reload();

  }, [navigate]);

  return null;
}
export default Logout;