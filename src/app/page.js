import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "300px",
          background:
            "radial-gradient(ellipse, rgba(67,97,238,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: "350px",
          height: "200px",
          background:
            "radial-gradient(ellipse, rgba(6,214,160,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "720px",
          animation: "fadeUp 0.7s ease forwards",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 16px",
            borderRadius: "100px",
            background: "rgba(6,214,160,0.1)",
            border: "1px solid rgba(6,214,160,0.2)",
            marginBottom: "32px",
            fontSize: "12px",
            fontWeight: "500",
            color: "var(--accent-cyan)",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--accent-cyan)",
              boxShadow: "0 0 8px #06d6a0",
              animation: "pulse-dot 2s ease infinite",
              display: "inline-block",
            }}
          />
          AI-Powered Strategy
        </div>

        {/* Heading */}
        <h1
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(36px, 6vw, 72px)",
            fontWeight: "800",
            letterSpacing: "-0.03em",
            lineHeight: "1.05",
            marginBottom: "24px",
            color: "var(--text-primary)",
          }}
        >
          Turn Client Ideas Into{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #06d6a0, #4361ee)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Website Plans
          </span>
        </h1>

        {/* Subtext */}
        <p
          style={{
            fontSize: "17px",
            color: "var(--text-secondary)",
            fontWeight: "300",
            marginBottom: "48px",
            lineHeight: "1.7",
            maxWidth: "520px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Generate full website strategies — pages, SEO, tech stack, timelines &
          costs — in seconds using AI.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/register"
            className="btn"
            style={{ padding: "15px 36px", fontSize: "15px" }}
          >
            Get started free →
          </Link>
          <Link
            href="/login"
            className="btn-ghost"
            style={{ padding: "14px 28px", fontSize: "15px" }}
          >
            Sign in
          </Link>
        </div>

        {/* Stats row */}
        <div
          style={{
            display: "flex",
            gap: "40px",
            justifyContent: "center",
            marginTop: "72px",
            paddingTop: "40px",
            borderTop: "1px solid var(--border)",
            flexWrap: "wrap",
          }}
        >
          {[
            { value: "10s", label: "Plan generation" },
            { value: "100%", label: "AI-powered" },
            { value: "∞", label: "Ideas possible" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontSize: "28px",
                  fontWeight: "800",
                  color: "var(--accent-cyan)",
                  letterSpacing: "-0.02em",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }
      `}</style>
    </div>
  );
}
