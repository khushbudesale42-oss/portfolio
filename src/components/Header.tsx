const Header = () => {
  return (
    <nav style={nav}>
      <h2 style={{ margin: 0 }}>Khushbu Desale</h2>

      <div style={links}>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

const nav = {
  // ❌ removed sticky
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 40px",
  background: "#111",
  color: "white",
};

const links = {
  display: "flex",
  gap: "20px",
};

export default Header;