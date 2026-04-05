"use client";
import { useEffect, useState } from "react";
import API from "../utils/api";
import Link from "next/link";

function PlanModal({ plan, onClose }) {
  const data = plan.generated_plan;

  useEffect(() => {
    const handleKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(8,12,16,0.85)",
        backdropFilter: "blur(12px)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        animation: "fadeIn 0.2s ease forwards",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "820px",
          maxHeight: "88vh",
          overflowY: "auto",
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          borderRadius: "24px",
          animation: "slideUp 0.3s ease forwards",
        }}
      >
        {/* Modal header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "24px 28px",
            borderBottom: "1px solid var(--border)",
            position: "sticky",
            top: 0,
            background: "var(--bg-secondary)",
            zIndex: 10,
            borderRadius: "24px 24px 0 0",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                fontWeight: "600",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--accent-cyan)",
                marginBottom: "6px",
              }}
            >
              Full Plan
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "22px",
                fontWeight: "800",
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
                textTransform: "capitalize",
              }}
            >
              {plan.business_type}
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
              fontSize: "18px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--bg-card-hover)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--bg-card)";
              e.currentTarget.style.color = "var(--text-secondary)";
            }}
          >
            ×
          </button>
        </div>

        {/* Modal body */}
        <div
          style={{
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* Summary strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <div
              style={{
                padding: "16px 20px",
                background: "rgba(6,214,160,0.06)",
                border: "1px solid rgba(6,214,160,0.15)",
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span style={{ fontSize: "24px" }}>📅</span>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-secondary)",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "4px",
                  }}
                >
                  Timeline
                </div>
                <div
                  style={{
                    fontSize: "16px",
                    fontWeight: "700",
                    fontFamily: "Syne, sans-serif",
                    color: "var(--text-primary)",
                  }}
                >
                  {data.timeline}
                </div>
              </div>
            </div>
            <div
              style={{
                padding: "16px 20px",
                background: "rgba(6,214,160,0.06)",
                border: "1px solid rgba(6,214,160,0.15)",
                borderRadius: "14px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
              }}
            >
              <span style={{ fontSize: "24px" }}>💰</span>
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-secondary)",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: "4px",
                  }}
                >
                  Estimated Cost
                </div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: "800",
                    fontFamily: "Syne, sans-serif",
                    color: "var(--accent-cyan)",
                  }}
                >
                  {data.estimated_cost}
                </div>
              </div>
            </div>
          </div>

          {/* Pages */}
          <Section icon="📄" title="Pages">
            <div
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {data.pages?.map((page, i) => (
                <details
                  key={i}
                  style={{ borderRadius: "12px", overflow: "hidden" }}
                >
                  <summary
                    style={{
                      padding: "14px 16px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "12px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      listStyle: "none",
                      userSelect: "none",
                      transition: "background 0.2s",
                    }}
                  >
                    <span
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "6px",
                        background: "rgba(6,214,160,0.15)",
                        border: "1px solid rgba(6,214,160,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: "700",
                        color: "var(--accent-cyan)",
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "var(--text-primary)",
                        }}
                      >
                        {page.name}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "var(--text-secondary)",
                          marginTop: "2px",
                        }}
                      >
                        {page.purpose}
                      </div>
                    </div>
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "12px",
                      }}
                    >
                      ▸
                    </span>
                  </summary>
                  <div
                    style={{
                      padding: "12px 16px 16px",
                      background: "var(--bg-card)",
                      borderLeft: "1px solid var(--border)",
                      borderRight: "1px solid var(--border)",
                      borderBottom: "1px solid var(--border)",
                      borderRadius: "0 0 12px 12px",
                      marginTop: "-2px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: "600",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "var(--text-muted)",
                        marginBottom: "10px",
                      }}
                    >
                      Sections
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      {page.sections?.map((sec, j) => (
                        <div
                          key={j}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "10px",
                            fontSize: "13px",
                            color: "var(--text-secondary)",
                            lineHeight: "1.5",
                          }}
                        >
                          <span
                            style={{
                              color: "var(--accent-cyan)",
                              flexShrink: 0,
                              marginTop: "1px",
                            }}
                          >
                            ›
                          </span>
                          {typeof sec === "string" ? (
                            sec
                          ) : (
                            <div>
                              <span
                                style={{
                                  color: "var(--text-primary)",
                                  fontWeight: "500",
                                }}
                              >
                                {sec.title}
                              </span>
                              {sec.content && (
                                <div
                                  style={{
                                    fontSize: "12px",
                                    color: "var(--text-secondary)",
                                    marginTop: "2px",
                                  }}
                                >
                                  {sec.content}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </Section>

          {/* SEO Keywords */}
          <Section icon="🔍" title="SEO Keywords">
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {data.seo_keywords?.map((k, i) => (
                <span
                  key={i}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "100px",
                    background: "rgba(6,214,160,0.1)",
                    border: "1px solid rgba(6,214,160,0.2)",
                    color: "var(--accent-cyan)",
                    fontSize: "13px",
                    fontWeight: "500",
                  }}
                >
                  {k}
                </span>
              ))}
            </div>
          </Section>

          {/* Tech Stack */}
          <Section icon="⚙️" title="Tech Stack">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "12px",
              }}
            >
              {Object.entries(data.tech_stack || {}).map(([layer, items]) => (
                <div
                  key={layer}
                  style={{
                    padding: "14px 16px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "10px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--text-muted)",
                      marginBottom: "10px",
                    }}
                  >
                    {layer}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "6px",
                    }}
                  >
                    {items.map((item, i) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "13px",
                          color: "var(--text-primary)",
                          fontWeight: "500",
                        }}
                      >
                        <span
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            background: "var(--accent-blue)",
                            flexShrink: 0,
                          }}
                        />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Recommendations */}
          {data.recommendations?.length > 0 && (
            <Section icon="💡" title="Recommendations">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {data.recommendations.map((rec, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: "12px",
                      padding: "12px 16px",
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        background: "rgba(67,97,238,0.2)",
                        border: "1px solid rgba(67,97,238,0.3)",
                        color: "var(--accent-blue)",
                        fontSize: "11px",
                        fontWeight: "700",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "1px",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "var(--text-secondary)",
                        lineHeight: "1.6",
                      }}
                    >
                      {rec}
                    </span>
                  </div>
                ))}
              </div>
            </Section>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ icon, title, children }) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "14px",
        }}
      >
        <span style={{ fontSize: "16px" }}>{icon}</span>
        <h3
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "15px",
            fontWeight: "700",
            color: "var(--text-primary)",
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

export default function Dashboard() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await API.get("/plan");
        setPlans(res.data.plans);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchPlans();
  }, []);

  return (
    <div style={{ minHeight: "calc(100vh - 64px)", padding: "48px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "48px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "11px",
                fontWeight: "600",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--accent-cyan)",
                marginBottom: "10px",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: "16px",
                  height: "1px",
                  background: "var(--accent-cyan)",
                }}
              />
              Your workspace
            </div>
            <h2
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "32px",
                fontWeight: "800",
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              Website Plans
            </h2>
          </div>
          <Link href="/generate" className="btn">
            + New Plan
          </Link>
        </div>

        {/* Loading state */}
        {loading && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "20px",
            }}
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "20px",
                  height: "280px",
                  animation: "pulse 1.5s ease infinite",
                }}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && plans.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "80px 24px",
              background: "var(--bg-card)",
              border: "1px dashed var(--border)",
              borderRadius: "24px",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
            <h3
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "20px",
                color: "var(--text-primary)",
                marginBottom: "8px",
              }}
            >
              No plans yet
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                marginBottom: "24px",
                fontSize: "14px",
              }}
            >
              Generate your first AI website strategy plan
            </p>
            <Link href="/generate" className="btn">
              Generate a plan →
            </Link>
          </div>
        )}

        {/* Plans grid */}
        {!loading && plans.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "20px",
            }}
          >
            {plans.map((p, idx) => {
              const data = p.generated_plan;
              return (
                <div
                  key={p._id}
                  className="card"
                  style={{
                    padding: "28px",
                    animation: `fadeUp 0.5s ease ${idx * 0.08}s both`,
                  }}
                >
                  {/* Card header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "20px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "inline-block",
                          padding: "4px 10px",
                          background: "rgba(6,214,160,0.1)",
                          border: "1px solid rgba(6,214,160,0.2)",
                          borderRadius: "100px",
                          fontSize: "11px",
                          color: "var(--accent-cyan)",
                          fontWeight: "500",
                          marginBottom: "10px",
                          textTransform: "capitalize",
                        }}
                      >
                        {p.business_type}
                      </div>
                      <h3
                        style={{
                          fontFamily: "Syne, sans-serif",
                          fontSize: "18px",
                          fontWeight: "700",
                          color: "var(--text-primary)",
                          letterSpacing: "-0.01em",
                          textTransform: "capitalize",
                        }}
                      >
                        {p.business_type}
                      </h3>
                    </div>
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "10px",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "16px",
                        flexShrink: 0,
                      }}
                    >
                      📄
                    </div>
                  </div>

                  {/* Pages preview */}
                  {data.pages?.slice(0, 2).map((page, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "12px",
                        background: "var(--bg-card)",
                        borderRadius: "10px",
                        marginBottom: "8px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: "600",
                          color: "var(--text-primary)",
                          marginBottom: "3px",
                        }}
                      >
                        {page.name}
                      </p>
                      <p
                        style={{
                          fontSize: "12px",
                          color: "var(--text-muted)",
                          lineHeight: "1.5",
                        }}
                      >
                        {page.purpose}
                      </p>
                    </div>
                  ))}

                  {/* SEO keywords */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px",
                      marginTop: "16px",
                      marginBottom: "16px",
                    }}
                  >
                    {data.seo_keywords?.slice(0, 4).map((k, i) => (
                      <span key={i} className="badge-blue">
                        {k}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: "16px",
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <div style={{ display: "flex", gap: "16px" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "var(--text-muted)",
                        }}
                      >
                        📅 {data.timeline}
                      </span>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "var(--text-muted)",
                        }}
                      >
                        💰 {data.estimated_cost}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedPlan(p)}
                      style={{
                        padding: "7px 14px",
                        background: "transparent",
                        border: "1px solid rgba(6,214,160,0.25)",
                        borderRadius: "8px",
                        color: "var(--accent-cyan)",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        fontFamily: "Syne, sans-serif",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background =
                          "rgba(6,214,160,0.1)";
                        e.currentTarget.style.borderColor =
                          "rgba(6,214,160,0.4)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.borderColor =
                          "rgba(6,214,160,0.25)";
                      }}
                    >
                      View →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedPlan && (
        <PlanModal plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
      )}

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.2; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        details summary::-webkit-details-marker { display: none; }
        details[open] summary { border-radius: 12px 12px 0 0 !important; border-bottom-color: transparent !important; }
        details[open] summary span:last-child { transform: rotate(90deg); }
        details[open] summary span:last-child { display: inline-block; transition: transform 0.2s; }
      `}</style>
    </div>
  );
}
