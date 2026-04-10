"use client";
import Link from "next/link";
import { logout, getToken } from "../src/app/utils/auth.js";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const MobileNav = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const handleLogout = () => {
    logout();
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 20px",
        height: "64px",
        borderBottom: "1px solid var(--nav-border)",
        background: "var(--nav-bg)",
        backdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "9px",
            background: "linear-gradient(135deg, #06d6a0, #04a87e)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            fontWeight: "800",
            color: "#080c10",
            fontFamily: "Syne, sans-serif",
          }}
        >
          W
        </div>
        <span
          style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: "700",
            fontSize: "17px",
            color: "var(--text-primary)",
            letterSpacing: "-0.01em",
            transition: "color 0.3s ease",
          }}
        >
          WebBreif
        </span>
      </Link>

      {/* Right side actions */}
      {isLoggedIn && (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Link
            href="/dashboard"
            style={{
              padding: "7px 12px",
              borderRadius: "10px",
              fontSize: "13px",
              fontFamily: "DM Sans, sans-serif",
              fontWeight: "400",
              color: "var(--nav-link)",
              textDecoration: "none",
            }}
          >
            Dashboard
          </Link>
          <button
            onClick={handleLogout}
            style={{
              padding: "7px 12px",
              borderRadius: "10px",
              fontSize: "13px",
              fontFamily: "DM Sans, sans-serif",
              fontWeight: "400",
              color: "rgba(255, 100, 100, 0.7)",
              background: "transparent",
              border: "none",
              cursor: "pointer",
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </nav>
  );
};

export default MobileNav;
