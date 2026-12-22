function Navbar({ onLoginClick }) {
  return (
    <nav className="navbar">
      <div className="logo">
        10 Minute School
      </div>

      <div className="nav-links">
        <a href="#">Class 5-12</a>
        <a href="#">English</a>
        <a href="#">Store</a>
        <a href="#">Others</a>
      </div>

      <div className="nav-actions">
        <button onClick={onLoginClick}>Login</button>
      </div>
    </nav>
  )
}

export default Navbar