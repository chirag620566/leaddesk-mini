import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/admin");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="logo">
          LeadDesk<span>.</span>
        </Link>

        <p className="eyebrow">ADMIN ACCESS</p>
        <h1>Welcome back.</h1>
        <p className="auth-subtitle">
          Sign in to manage your incoming leads.
        </p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error">{error}</p>}

          <button disabled={loading}>
            {loading ? "Signing in..." : "Sign in →"}
          </button>
        </form>

        <Link to="/" className="back-link">
          ← Back to website
        </Link>
      </div>
    </div>
  );
}

export default Login;