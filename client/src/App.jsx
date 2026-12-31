import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">Welcome to NotesQuiz AI</h1>
        <p className="mt-2 text-gray-600">Hero, cards and footer come next.</p>
      </main>
    </div>
  )
}

export default App