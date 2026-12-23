
import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!user.name || !user.email || !user.password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      await api.post("/users", {
        ...user,
        name: user.name.trim(),
        email: user.email.trim().toLowerCase(),
        role: "user"
      });

      alert("Registration Successful!");

      navigate("/login");

    } catch (error) {
      console.log(error);
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>📚 Library Management System</h1>
        <h2>Create Account</h2>

        <p>Register to access your library</p>

        <form onSubmit={handleSubmit}>

          <label htmlFor="register-name">Full Name</label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            name="name"
            placeholder="Enter your full name"
            value={user.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-email">Email Address</label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            name="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            name="password"
            placeholder="Create a password"
            value={user.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login Here</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
