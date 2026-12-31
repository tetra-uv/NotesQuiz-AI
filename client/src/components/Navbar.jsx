import { useState } from 'react'

function Navbar(){
    const [menuOpen , setMenuOpen] = useState(false)
    const links = [
        {label : 'Home', href : '/'},
        {label : 'Dashboard', href : '/dashboard'}, 
        {label : 'Create Deck', href : '/create'},
    ]
    return(
        <nav className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="text-xl font-bold text-indigo-600">
            NotesQuiz AI
            </a>

            <div className="hidden md:flex items-center gap-6">
                {links.map((link) => (
                    <a 
                    key = {link.label}
                    href= {link.href}
                    className="text-gray-600 hover:text-indigo-600 transition-colors duration-300"
                    >
                        {link.label}
                    </a> ))}
                <a
                    href="/login"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                >
                Log in
                </a>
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
            <a
              key={link.label}
              href={link.href}
              className="text-gray-700 hover:text-indigo-600"
            >
              {link.label}
            </a>  ))}
          <a
            href="/login"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-center hover:bg-indigo-700"
          >
            Log in
          </a>
        </div>)}
    </nav>
  )
}

export default Navbar
