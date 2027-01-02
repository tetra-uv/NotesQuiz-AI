import { Link } from 'react-router'

function Footer(){
    return (
        <footer className="bg-white border-t border-gray-200 mt-16">
            <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-500 text-sm">© 2027 NotesQuiz AI</p>

                <div className="flex gap-6 text-sm">
                    <Link to="/" className="text-gray-600 hover:text-indigo-600">Home</Link>
                    <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600">Dashboard</Link>
                    <Link to="/create" className="text-gray-600 hover:text-indigo-600">Create Deck</Link>
                </div> 

                <div className="flex gap-4 text-sm">
                    <a href="https://github.com/tetra-uv/NotesQuiz-AI" className="text-gray-600 hover:text-indigo-600">GitHub</a>
                    <a href="#" className="text-gray-600 hover:text-indigo-600">LinkedIn</a>
                </div>   
            </div>
        </footer>
    )
}

export default Footer 