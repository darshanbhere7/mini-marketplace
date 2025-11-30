import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../supabase/client";

export default function Navbar() {
  const { pathname } = useLocation();
  const [userName, setUserName] = useState("");
  const [openDropdown, setOpenDropdown] = useState(false);

  useEffect(() => {
    fetchUserName();
  }, []);

  const fetchUserName = async () => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return;

    const { data: profile } = await supabase
      .from("profiles")
      .select("name")
      .eq("id", user.id)
      .single();

    if (profile?.name) {
      setUserName(profile.name);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <nav
      className="navbar navbar-expand-lg py-3 shadow-sm"
      style={{
        backdropFilter: "blur(14px)",
        background: "rgba(255, 255, 255, 0.85)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div className="container-fluid px-4">

        {/* BRAND */}
        <Link className="navbar-brand fw-bold" to="/home" style={{ fontSize: "1.6rem", color: "#111827" }}>
          Marketplace
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-center gap-3">

            <NavItem to="/home" label="Home" active={pathname === "/home"} />
            <NavItem to="/sell" label="Sell Product" active={pathname === "/sell"} />

            {/* USER DROPDOWN */}
            {userName && (
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle fw-semibold"
                  onClick={() => setOpenDropdown(!openDropdown)}
                  style={{
                    cursor: "pointer",
                    userSelect: "none",
                    color: "#1f2937",
                    fontSize: "1.07rem",
                  }}
                >
                  👤 {userName}
                </span>

                {openDropdown && (
                  <ul
                    className="dropdown-menu show"
                    style={{
                      right: 0,
                      left: "auto",
                      marginTop: "10px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                      borderRadius: "10px",
                      animation: "fadeIn 0.2s ease",
                    }}
                  >
                    <li>
                      <button className="dropdown-item text-danger fw-semibold" onClick={logout}>
                        Logout
                      </button>
                    </li>
                  </ul>
                )}
              </li>
            )}

          </ul>
        </div>
      </div>

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </nav>
  );
}


function NavItem({ to, label, active }) {
  return (
    <li className="nav-item">
      <Link
        to={to}
        className="nav-link position-relative"
        style={{
          fontSize: "1.07rem",
          fontWeight: 500,
          paddingBottom: "6px",
          color: active ? "#2563eb" : "#374151",
        }}
      >
        {label}

        <span
          className="position-absolute start-50 translate-middle-x"
          style={{
            bottom: "0px",
            height: "2px",
            width: active ? "100%" : "0%",
            backgroundColor: "#2563eb",
            transition: "0.3s ease",
          }}
        ></span>
      </Link>
    </li>
  );
}
