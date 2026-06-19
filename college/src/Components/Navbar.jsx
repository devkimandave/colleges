function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <h2>My Website</h2>
      <div className="nav-links">
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('about')}>About</button>
        <button onClick={() => setPage('contact')}>Contact</button>
        <button onClick={() => setPage('events')}>Events</button>
        <button onClick={() => setPage('programs')}>Programs</button>
      </div>
    </nav>
  )
}

export default Navbar