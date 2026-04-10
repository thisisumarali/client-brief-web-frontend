"use client";
import { useState, useEffect } from "react";
import API from "../utils/api";
import { setToken, getToken } from "../utils/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if already logged in
  useEffect(() => {
    if (getToken()) {
      router.replace("/dashboard");
    }
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await API.post("/auth/login", form);
      setToken(res.data.token);
      router.push("/dashboard");
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          animation: "fadeUp 0.6s ease forwards",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "36px", textAlign: "center" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              background:
                "linear-gradient(135deg, rgba(6,214,160,0.2), rgba(6,214,160,0.05))",
              border: "1px solid rgba(6,214,160,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              fontSize: "22px",
            }}
          >
            🔐
          </div>
          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "28px",
              fontWeight: "700",
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "8px",
            }}
          >
            Welcome back
          </h2>
          <p style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
            Sign in to your WebBreif account
          </p>
        </div>

        {/* Form card */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "20px",
            padding: "32px",
            backdropFilter: "blur(16px)",
          }}
        >
          {error && (
            <div
              style={{
                padding: "12px 16px",
                background: "rgba(255, 80, 80, 0.08)",
                border: "1px solid rgba(255,80,80,0.2)",
                borderRadius: "10px",
                color: "#ff8080",
                fontSize: "13px",
                marginBottom: "20px",
              }}
            >
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                  marginBottom: "7px",
                  fontWeight: "500",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="input"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                  marginBottom: "7px",
                  fontWeight: "500",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="input"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <button
              className="btn"
              style={{
                marginTop: "8px",
                width: "100%",
                opacity: loading ? 0.7 : 1,
              }}
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in →"}
            </button>
          </form>
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "24px",
            fontSize: "14px",
            color: "var(--text-muted)",
          }}
        >
          Don't have an account?{" "}
          <Link
            href="/register"
            style={{
              color: "var(--accent-cyan)",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            Create one
          </Link>
        </p>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
