import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Zap,
  Shield,
  Users,
  Layers
} from "lucide-react";

export default function Landing() {
  return (
    <div style={{ background: "#f7f8fa", minHeight: "100vh" }}>

      {/* Navbar */}
      <nav className="navbar navbar-light bg-white shadow-sm py-3 fixed-top">
        <div className="container d-flex justify-content-between">
          <div className="d-flex align-items-center gap-2">
            <ShoppingBag size={28} />
            <h4 className="m-0 fw-bold">MarketHub</h4>
          </div>

          <div className="d-flex gap-3">
            <Link className="text-decoration-none text-secondary fw-semibold" to="/login">
              Login
            </Link>

            <Link className="btn btn-dark px-4" to="/signup">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container" style={{ paddingTop: "140px", paddingBottom: "80px" }}>
        <div className="row align-items-center">

          {/* Left Content */}
          <div className="col-lg-6 mb-5 mb-lg-0">

            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white shadow-sm mb-4">
              <Zap size={18} color="#2563eb" />
              <small className="fw-semibold text-primary">Trusted by 50,000+ users</small>
            </div>

            <h1 className="fw-bold display-5" style={{ color: "#1f2937" }}>
              Buy & Sell <br />
              <span style={{ color: "#475569" }}>Anything Instantly</span>
            </h1>

            <p className="lead text-secondary mt-3 mb-4">
              A modern marketplace for students, creators & entrepreneurs.
              List your products and connect with buyers instantly.
            </p>

            <div className="d-flex gap-3 mb-5">
              <Link className="btn btn-dark btn-lg px-4" to="/signup">
                Start Selling Now
              </Link>
              <Link className="btn btn-outline-dark btn-lg px-4" to="/login">
                Browse Products
              </Link>
            </div>

            {/* Stats */}
            <div className="row pt-4 border-top">
              <div className="col-4">
                <h3 className="fw-bold">50K+</h3>
                <small className="text-secondary">Active Users</small>
              </div>
              <div className="col-4">
                <h3 className="fw-bold">200K+</h3>
                <small className="text-secondary">Products Sold</small>
              </div>
              <div className="col-4">
                <h3 className="fw-bold">4.8★</h3>
                <small className="text-secondary">User Rating</small>
              </div>
            </div>
          </div>

          {/* Right Abstract Illustration */}
          <div className="col-lg-6">
            <div
              className="rounded-4 shadow-lg p-5"
              style={{
                background: "linear-gradient(135deg, #eef2ff, #e0f2fe, #f0f9ff)",
                minHeight: "360px",
                border: "1px solid #e2e8f0"
              }}
            >
              <div className="text-center">
                <div
                  className="rounded-circle mx-auto mb-4 shadow"
                  style={{
                    width: 120,
                    height: 120,
                    background: "#ffffffaa",
                    backdropFilter: "blur(5px)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                >
                  <Layers size={60} color="#2563eb" />
                </div>

                <h4 className="fw-bold mb-2" style={{ color: "#1e40af" }}>
                  Your Marketplace. Your Way.
                </h4>

                <p className="text-secondary">
                  Manage listings, connect with buyers and grow your mini-business — all in one clean dashboard.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Features Section */}
      <div className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="fw-bold mb-3" style={{ color: "#1f2937" }}>
            Why Choose MarketHub?
          </h2>
          <p className="text-secondary mb-5">
            Everything you need to buy & sell with confidence
          </p>

          <div className="row g-4">
            <FeatureCard
              Icon={Zap}
              title="Lightning Fast"
              desc="List your products in under 60 seconds."
            />

            <FeatureCard
              Icon={Shield}
              title="Secure & Safe"
              desc="Advanced verification & buyer protection."
            />

            <FeatureCard
              Icon={Users}
              title="Community First"
              desc="A trusted network of students & creators."
            />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-5 text-center text-white" style={{ background: "#1e3a8a" }}>
        <h2 className="fw-bold mb-2">Ready to Get Started?</h2>
        <p className="mb-4 text-light">
          Join thousands of successful sellers today.
        </p>

        <Link className="btn btn-light btn-lg px-5 fw-semibold" to="/signup">
          Create Free Account
        </Link>
      </div>

      {/* Footer */}
      <footer className="py-3 text-center bg-light text-secondary border-top">
        © 2024 MarketHub. All rights reserved.
      </footer>

    </div>
  );
}

function FeatureCard({ Icon, title, desc }) {
  return (
    <div className="col-md-4">
      <div className="p-4 border rounded-4 shadow-sm h-100">
        <div
          className="rounded mb-3 mx-auto d-flex justify-content-center align-items-center"
          style={{
            width: 60,
            height: 60,
            background: "#eff6ff"
          }}
        >
          <Icon size={28} color="#2563eb" />
        </div>

        <h5 className="fw-bold">{title}</h5>
        <p className="text-secondary mt-2">{desc}</p>
      </div>
    </div>
  );
}
