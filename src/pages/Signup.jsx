import { useState, useEffect } from "react";
import { supabase } from "../supabase/client";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fade, setFade] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setFade(true), 100);
  }, []);

  // ⭐ REGEX
  const nameRegex = /^[A-Za-z ]{3,}$/;
  const phoneRegex = /^[6-9]\d{9}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^.{6,}$/;

  // ⭐ LIVE VALIDATION
  const validateField = (name, value) => {
    const newErrors = { ...errors };

    if (name === "name") {
      if (!value) newErrors.name = "Name is required";
      else if (!nameRegex.test(value))
        newErrors.name = "Enter a valid name (min 3 letters)";
      else delete newErrors.name;
    }

    if (name === "phone") {
      if (!value) newErrors.phone = "Phone number is required";
      else if (!phoneRegex.test(value))
        newErrors.phone = "Invalid phone number (10 digits, starts with 6–9)";
      else delete newErrors.phone;
    }

    if (name === "email") {
      if (!value) newErrors.email = "Email is required";
      else if (!emailRegex.test(value))
        newErrors.email = "Enter a valid email";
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

  const handleSignup = async () => {
    if (Object.keys(errors).length > 0) {
      alert("Fix the errors before submitting.");
      return;
    }

    if (!form.name || !form.phone || !form.email || !form.password) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    });

    if (authError) {
      alert(authError.message);
      setLoading(false);
      return;
    }

    const { error: profileError } = await supabase.from("profiles").insert([
      {
        id: authData.user.id,
        name: form.name,
        phone: form.phone,
      },
    ]);

    if (profileError) {
      alert(profileError.message);
      setLoading(false);
      return;
    }

    alert("Signup successful! Please login.");
    navigate("/login");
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
          width: "460px",
          borderRadius: "18px",
          border: "none",
          opacity: fade ? 1 : 0,
          transform: fade ? "translateY(0)" : "translateY(20px)",
          transition: "0.6s ease",
        }}
      >
        <h2 className="text-center mb-4 fw-bold" style={{ color: "#1e293b" }}>
          Create Your Account 🚀
        </h2>

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            name="name"
            className={`form-control form-control-lg ${
              errors.name ? "is-invalid" : ""
            }`}
            placeholder="Enter your full name"
            onChange={handleChange}
          />
          {errors.name && (
            <div className="text-danger mt-1 small">{errors.name}</div>
          )}
        </div>

        {/* PHONE */}
        <div className="mb-3">
          <label className="form-label fw-semibold">Phone Number</label>
          <input
            type="text"
            name="phone"
            className={`form-control form-control-lg ${
              errors.phone ? "is-invalid" : ""
            }`}
            placeholder="Enter your phone number"
            onChange={handleChange}
          />
          {errors.phone && (
            <div className="text-danger mt-1 small">{errors.phone}</div>
          )}
        </div>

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
            placeholder="Create a password"
            onChange={handleChange}
          />
          {errors.password && (
            <div className="text-danger mt-1 small">{errors.password}</div>
          )}
        </div>

        {/* SIGNUP BUTTON */}
        <button
          className="btn btn-lg w-100 mt-2"
          onClick={handleSignup}
          disabled={loading}
          style={{
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            color: "white",
            borderRadius: "10px",
            fontWeight: 600,
          }}
        >
          {loading ? "Creating account..." : "Signup"}
        </button>

        <p className="text-center mt-3">
          Already have an account?{" "}
          <Link
            to="/login"
            className="fw-semibold"
            style={{ color: "#2563eb", textDecoration: "none" }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
