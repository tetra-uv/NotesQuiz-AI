import { useState } from 'react'
import { Link } from 'react-router'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Create Deck', href: '/create' },
  ]

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-indigo-600">
          NotesQuiz AI
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="text-gray-600 hover:text-indigo-600 transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/login"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Log in
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden text-2xl text-gray-700"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 px-4 pb-4">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-center hover:bg-indigo-700"
          >
            Log in
          </Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar