
import { useState } from "react";
import useWindowSize from "../hooks/useWindowSize";

function Navbar() {
  const { width } = useWindowSize();
  const [menuOpen, setMenuOpen] = useState(false);

  const isMobile = width < 768;

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>NETFLIX</div>

      {/* Desktop Menu */}
      {!isMobile && (
        <div style={styles.links}>
          <a href="#">Home</a>
          <a href="#">TV Shows</a>
          <a href="#">Movies</a>
          <a href="#">My List</a>
        </div>
      )}

      {/* Mobile Menu Button */}
      {isMobile && (
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={styles.menuBtn}
        >
          ☰
        </button>
      )}

      {/* Mobile Dropdown */}
      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <a href="#">Home</a>
          <a href="#">TV Shows</a>
          <a href="#">Movies</a>
          <a href="#">My List</a>
        </div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 20px",
    backgroundColor: "#111",
    color: "white",
    position: "relative",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "red",
  },
  links: {
    display: "flex",
    gap: "20px",
  },
  menuBtn: {
    fontSize: "24px",
    background: "none",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  mobileMenu: {
    position: "absolute",
    top: "60px",
    right: "10px",
    backgroundColor: "#222",
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default Navbar;