import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Role state - missing in your code
  const [role, setRole] = useState("user");

  const demoCredentials = {
    admin: {
      email: "admin@library.demo",
      password: "AdminDemo123"
    },

    user: {
      email: "user@library.demo",
      password: "UserDemo123"
    }
  };

  function changeRole(selectedRole) {
    setRole(selectedRole);
    setEmail("");
    setPassword("");
    setError("");
  }
  function fillDemoCredentials() {

  setEmail(demoCredentials[role].email);

  setPassword(demoCredentials[role].password);

  setError("");
}
  async function handleSubmit(e) {

    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    try {

      const response = await api.get("/users", {
        params: { email, password, role }
      });

      if (response.data.length > 0) {

        const user = response.data[0];

        localStorage.setItem(
          "user",
          JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          })
        );

        if (user.role === "admin") {

          alert("Admin Login Successful!");
          navigate("/admin");

        } else {

          alert("User Login Successful!");
          navigate("/user-dashboard");

        }

        window.location.reload();

      } else {

        setError("Invalid credentials for selected role");

      }

    } catch (error) {

      console.log(error);
      setError("Login failed. Please try again.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>📚 Library Management System</h1>

        {/* Role Selection */}

        <div className="login-tabs">

          <button
            type="button"
            className={role === "user" ? "active" : ""}
            onClick={() => changeRole("user")}
          >
            👤 User Login
          </button>

          <button
            type="button"
            className={role === "admin" ? "active" : ""}
            onClick={() => changeRole("admin")}
          >
            🛡️ Admin Login
          </button>

        </div>

        <h2>
          {role === "admin" ? "Admin Login" : "User Login"}
        </h2>

        <p>
          {role === "admin"
            ? "Login to manage your library"
            : "Login to explore your library"}
        </p>

        <form onSubmit={handleSubmit}>

          <label htmlFor="login-email">Email Address</label>

          <input
            id="login-email"
            type="email"
            autoComplete="username"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>

          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <p className="error-message">{error}</p>
          )}

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : role === "admin"
                ? "Login as Admin"
                : "Login as User"}
          </button>

        </form>

        {/* Registration only for normal users */}

        {role === "user" && (
          <p className="auth-footer">
            Don't have an account?{" "}
            <Link to="/register">Register Here</Link>
          </p>
        )}

        {/* Demo Credentials Section */}

<div className="demo-credentials">

  <h3>🔑 Demo Login Credentials</h3>

  <p className="demo-note">
    For recruiters and project demonstrations
  </p>

  <h4>
    {role === "admin" ? "Admin Account" : "User Account"}
  </h4>

  <p>
    <strong>Email:</strong>{" "}
    {demoCredentials[role].email}
  </p>

  <p>
    <strong>Password:</strong>{" "}
    {demoCredentials[role].password}
  </p>

  <button
    type="button"
    className="demo-btn"
    onClick={fillDemoCredentials}
  >
    Auto Fill Credentials
  </button>

</div>

      </div>
    </div>
  );
}

export default Login;