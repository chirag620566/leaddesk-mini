import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Home() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    budget: "",
    message: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.budget ||
      !form.message.trim()
    ) {
      setError("Please complete all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.message.trim().length < 10) {
      setError("Please tell us a little more about your project.");
      return;
    }

    setLoading(true);

    const { error: submitError } = await supabase
      .from("leads")
      .insert([
        {
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          budget: form.budget,
          message: form.message.trim(),
        },
      ]);

    setLoading(false);

  if (submitError) {
  console.error("SUPABASE ERROR:", submitError);
  setError(submitError.message || "Something went wrong.");
  return;
}
    setSuccess("Thanks! Your enquiry has been received.");

    setForm({
      name: "",
      email: "",
      budget: "",
      message: "",
    });
  };

  return (
    <main className="site">
      <nav className="navbar">
        <Link to="/" className="logo">
          LeadDesk<span>.</span>
        </Link>

        <Link to="/login" className="admin-link">
          Admin Login
        </Link>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="tag">SMART LEAD MANAGEMENT</p>

          <h1>
            Turn conversations
            <br />
            into <span>customers.</span>
          </h1>

          <p className="subtitle">
            Tell us what you're looking for and our team will get back
            to you with the right solution for your project.
          </p>

          <div className="features">
            <span>✓ Quick response</span>
            <span>✓ No commitment</span>
            <span>✓ Built for your goals</span>
          </div>
        </div>

        <div className="form-card">
          <div className="form-heading">
            <p>START A CONVERSATION</p>
            <h2>Let's build something great.</h2>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="name">Name</label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />

            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />

            <label htmlFor="budget">Budget range</label>

            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
            >
              <option value="">Select a range</option>
              <option value="$500-$1,000">$500 – $1,000</option>
              <option value="$1,000-$5,000">$1,000 – $5,000</option>
              <option value="$5,000-$10,000">$5,000 – $10,000</option>
              <option value="$10,000+">$10,000+</option>
            </select>

            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us a little about your project..."
              value={form.message}
              onChange={handleChange}
            />

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="success" role="status">
                {success}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send enquiry →"}
            </button>
          </form>

          <p className="privacy">
            We only use your details to respond to your enquiry.
          </p>
        </div>
      </section>

      <footer>
        <p>© 2026 LeadDesk Mini</p>

        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noreferrer"
        >
          Built for Digital Heroes Training Task
        </a>
      </footer>
    </main>
  );
}

export default Home;