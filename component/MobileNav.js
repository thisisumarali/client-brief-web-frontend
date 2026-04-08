import Link from "next/link";

const MobileNav = () => {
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
    </nav>
  );
};

export default MobileNav;
