"use client";
import { useState } from "react";
import API from "../utils/api";

const ResultSection = ({ icon, title, children }) => (
  <div
    style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "24px",
      backdropFilter: "blur(12px)",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "16px",
      }}
    >
      <span style={{ fontSize: "18px" }}>{icon}</span>
      <h3
        style={{
          fontFamily: "Syne, sans-serif",
          fontSize: "16px",
          fontWeight: "700",
          color: "#f0f4f8",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h3>
    </div>
    {children}
  </div>
);

export default function Generate() {
  const [form, setForm] = useState({
    businessType: "",
    description: "",
    targetAudience: "",
    features: "",
    budget: "",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await API.post("/plan/generate", form);
      setResult(res.data.plan.generated_plan);
    } catch (err) {
      setError("Generation failed. Please try again.");
    }
    setLoading(false);
  };

  const formFields = [
    {
      key: "businessType",
      label: "Business Type",
      placeholder: "e.g. E-commerce, SaaS, Restaurant…",
      type: "text",
      span: 1,
    },
    {
      key: "targetAudience",
      label: "Target Audience",
      placeholder: "e.g. Small businesses, Millennials…",
      type: "text",
      span: 1,
    },
    {
      key: "description",
      label: "Description",
      placeholder: "Describe what the business does…",
      type: "textarea",
      span: 2,
    },
    {
      key: "features",
      label: "Key Features",
      placeholder: "e.g. booking, payments, chat (comma separated)",
      type: "text",
      span: 1,
    },
    {
      key: "budget",
      label: "Budget Range",
      placeholder: "e.g. $5,000–$20,000",
      type: "text",
      span: 1,
    },
  ];

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", padding: "48px 24px" }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            marginBottom: "40px",
            animation: "fadeUp 0.5s ease forwards",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#06d6a0",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                display: "block",
                width: "16px",
                height: "1px",
                background: "#06d6a0",
              }}
            />
            AI Generator
          </div>
          <h2
            style={{
              fontFamily: "Syne, sans-serif",
              fontSize: "32px",
              fontWeight: "800",
              color: "#f0f4f8",
              letterSpacing: "-0.02em",
            }}
          >
            Generate a Website Plan
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "rgba(240,244,248,0.45)",
              marginTop: "8px",
            }}
          >
            Fill in the details and let AI craft a complete strategy
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "20px",
            padding: "32px",
            backdropFilter: "blur(16px)",
            marginBottom: "40px",
            animation: "fadeUp 0.6s ease 0.1s both",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {formFields.map(({ key, label, placeholder, type, span }) => (
              <div key={key} style={{ gridColumn: `span ${span}` }}>
                <label
                  style={{
                    display: "block",
                    fontSize: "11px",
                    color: "rgba(240,244,248,0.5)",
                    marginBottom: "8px",
                    fontWeight: "600",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </label>
                {type === "textarea" ? (
                  <textarea
                    placeholder={placeholder}
                    className="input"
                    rows={3}
                    style={{ resize: "vertical" }}
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                  />
                ) : (
                  <input
                    type={type}
                    placeholder={placeholder}
                    className="input"
                    onChange={(e) =>
                      setForm({ ...form, [key]: e.target.value })
                    }
                  />
                )}
              </div>
            ))}
          </div>

          {error && (
            <div
              style={{
                padding: "12px 16px",
                background: "rgba(255,80,80,0.08)",
                border: "1px solid rgba(255,80,80,0.2)",
                borderRadius: "10px",
                color: "#ff8080",
                fontSize: "13px",
                marginTop: "16px",
              }}
            >
              {error}
            </div>
          )}

          <button
            className="btn"
            style={{
              marginTop: "20px",
              width: "100%",
              padding: "15px",
              fontSize: "15px",
              opacity: loading ? 0.8 : 1,
            }}
            disabled={loading}
          >
            {loading ? (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid rgba(8,12,16,0.3)",
                    borderTopColor: "#080c10",
                    borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                    display: "inline-block",
                  }}
                />
                Generating your plan…
              </span>
            ) : (
              "Generate Plan →"
            )}
          </button>
        </form>

        {/* Results */}
        {result && (
          <div style={{ animation: "fadeUp 0.6s ease forwards" }}>
            {/* Success banner */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 20px",
                background: "rgba(6,214,160,0.08)",
                border: "1px solid rgba(6,214,160,0.2)",
                borderRadius: "14px",
                marginBottom: "28px",
                color: "#06d6a0",
                fontSize: "14px",
                fontWeight: "500",
              }}
            >
              <span>✦</span>
              <span>
                Your website plan is ready — scroll to explore all sections
              </span>
            </div>

            <div style={{ display: "grid", gap: "20px" }}>
              {/* Pages */}
              <ResultSection icon="📄" title="Pages">
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: "12px",
                  }}
                >
                  {result.pages?.map((page, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "16px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "12px",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "600",
                          fontSize: "14px",
                          color: "#f0f4f8",
                          marginBottom: "6px",
                        }}
                      >
                        {page.name}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "rgba(240,244,248,0.45)",
                          lineHeight: "1.5",
                          marginBottom: "10px",
                        }}
                      >
                        {page.purpose}
                      </div>
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {page.sections?.slice(0, 3).map((sec, idx) => (
                          <li
                            key={idx}
                            style={{
                              fontSize: "12px",
                              color: "rgba(240,244,248,0.55)",
                              padding: "3px 0",
                              paddingLeft: "12px",
                              position: "relative",
                            }}
                          >
                            <span
                              style={{
                                position: "absolute",
                                left: 0,
                                color: "#06d6a0",
                              }}
                            >
                              ›
                            </span>
                            {typeof sec === "string" ? sec : sec.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </ResultSection>

              {/* SEO + Tech in 2 columns */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                <ResultSection icon="🔍" title="SEO Keywords">
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}
                  >
                    {result.seo_keywords?.map((k, i) => (
                      <span key={i} className="badge-cyan">
                        {k}
                      </span>
                    ))}
                  </div>
                </ResultSection>

                <ResultSection icon="⚙️" title="Tech Stack">
                  {Object.entries(result.tech_stack || {}).map(
                    ([key, value]) => (
                      <div key={key} style={{ marginBottom: "12px" }}>
                        <div
                          style={{
                            fontSize: "11px",
                            fontWeight: "600",
                            textTransform: "capitalize",
                            letterSpacing: "0.06em",
                            color: "rgba(240,244,248,0.5)",
                            marginBottom: "6px",
                          }}
                        >
                          {key}
                        </div>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "6px",
                          }}
                        >
                          {value.map((item, i) => (
                            <span key={i} className="badge-blue">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ),
                  )}
                </ResultSection>
              </div>

              {/* Timeline + Cost */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                <ResultSection icon="📅" title="Timeline">
                  <p
                    style={{
                      color: "rgba(240,244,248,0.7)",
                      fontSize: "15px",
                      fontWeight: "500",
                    }}
                  >
                    {result.timeline}
                  </p>
                </ResultSection>
                <ResultSection icon="💰" title="Estimated Cost">
                  <p
                    style={{
                      color: "#06d6a0",
                      fontSize: "18px",
                      fontWeight: "700",
                      fontFamily: "Syne, sans-serif",
                    }}
                  >
                    {result.estimated_cost}
                  </p>
                </ResultSection>
              </div>

              {/* Recommendations */}
              {result.recommendations?.length > 0 && (
                <ResultSection icon="💡" title="Recommendations">
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {result.recommendations.map((rec, i) => (
                      <li
                        key={i}
                        style={{
                          display: "flex",
                          gap: "12px",
                          fontSize: "14px",
                          color: "rgba(240,244,248,0.7)",
                          lineHeight: "1.5",
                        }}
                      >
                        <span style={{ color: "#06d6a0", flexShrink: 0 }}>
                          →
                        </span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </ResultSection>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 640px) {
          form > div { grid-template-columns: 1fr !important; }
          form > div > div { grid-column: span 1 !important; }
        }
      `}</style>
    </div>
  );
}
