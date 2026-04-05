"use client";
import Link from "next/link";
import { logout } from "../src/app/utils/auth.js";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  // Persist preference across reloads
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      document.documentElement.classList.add("light");
      setIsLight(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isLight;
    setIsLight(next);
    if (next) {
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 32px",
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

      {/* Nav links */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Link
          href="/dashboard"
          style={{
            padding: "7px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontFamily: "DM Sans, sans-serif",
            fontWeight: "400",
            color: "var(--nav-link)",
            textDecoration: "none",
            transition: "color 0.2s, background 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "var(--nav-link-hover)";
            e.target.style.background = "var(--nav-link-hover-bg)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "var(--nav-link)";
            e.target.style.background = "transparent";
          }}
        >
          Dashboard
        </Link>

        <Link
          href="/generate"
          style={{
            padding: "7px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontFamily: "DM Sans, sans-serif",
            fontWeight: "400",
            color: "var(--nav-link)",
            textDecoration: "none",
            transition: "color 0.2s, background 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "var(--nav-link-hover)";
            e.target.style.background = "var(--nav-link-hover-bg)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "var(--nav-link)";
            e.target.style.background = "transparent";
          }}
        >
          Generate
        </Link>

        {/* Theme toggle button */}
        <button
          onClick={toggleTheme}
          title={isLight ? "Switch to dark mode" : "Switch to light mode"}
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "10px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            transition: "background 0.2s, border-color 0.2s, transform 0.2s",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--bg-card-hover)";
            e.currentTarget.style.borderColor = "var(--border-active)";
            e.currentTarget.style.transform = "scale(1.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "var(--bg-card)";
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {isLight ? "🌙" : "☀️"}
        </button>

        <button
          onClick={logout}
          style={{
            padding: "7px 16px",
            borderRadius: "10px",
            fontSize: "14px",
            fontFamily: "DM Sans, sans-serif",
            fontWeight: "400",
            color: "rgba(255, 100, 100, 0.7)",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            transition: "color 0.2s, background 0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#ff6b6b";
            e.target.style.background = "rgba(255,100,100,0.08)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "rgba(255,100,100,0.7)";
            e.target.style.background = "transparent";
          }}
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}
