import { useState, useEffect } from "react";
import { supabase } from "../supabase/client";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    setTimeout(() => setFade(true), 100);
  }, []);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^.{6,}$/;

  // 🔥 LIVE VALIDATION
  const validateField = (name, value) => {
    let newErrors = { ...errors };

    if (name === "email") {
      if (!value) newErrors.email = "Email is required";
      else if (!emailRegex.test(value)) newErrors.email = "Enter a valid email";
      else delete newErrors.email;
    }

    if (name === "password") {
      if (!value) newErrors.password = "Password is required";
      else if (!passwordRegex.test(value))
        newErrors.password = "Password must be at least 6 characters";
      else delete newErrors.password;
    }

    setErrors(newErrors);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    validateField(name, value);
  };

  const handleLogin = async () => {
    // Final validation check
    if (Object.keys(errors).length > 0) {
      alert("Fix the errors before submitting.");
      return;
    }

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password,
    });

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    alert("Login successful!");
    navigate("/home");
    setLoading(false);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f7f8fa, #eef1f5)",
      }}
    >
      <div
        className="card shadow-lg p-4"
        style={{
          width: "420px",
          borderRadius: "18px",
          border: "none",
          opacity: fade ? 1 : 0,
          transform: fade ? "translateY(0px)" : "translateY(20px)",
          transition: "0.6s ease",
        }}
      >
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#1e293b" }}>
          Welcome Back 👋
        </h2>

        {/* EMAIL */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Email</label>
          <input
            type="email"
            name="email"
            className={`form-control form-control-lg ${
              errors.email ? "is-invalid" : ""
            }`}
            placeholder="Enter your email"
            onChange={handleChange}
          />
          {errors.email && (
            <div className="text-danger mt-1 small">{errors.email}</div>
          )}
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Password</label>
          <input
            type="password"
            name="password"
            className={`form-control form-control-lg ${
              errors.password ? "is-invalid" : ""
            }`}
            placeholder="Enter your password"
            onChange={handleChange}
          />
          {errors.password && (
            <div className="text-danger mt-1 small">{errors.password}</div>
          )}
        </div>

        {/* LOGIN BUTTON */}
        <button
          className="btn btn-lg w-100 mt-3"
          onClick={handleLogin}
          disabled={loading}
          style={{
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            color: "white",
            borderRadius: "10px",
            fontWeight: 600,
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-3">
          Don’t have an account?{" "}
          <Link to="/signup" className="fw-semibold" style={{ color: "#2563eb" }}>
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
