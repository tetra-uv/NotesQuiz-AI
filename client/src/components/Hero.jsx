import { Link } from 'react-router'

function Hero(){
    return (
        <section className="max-w-6xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Turn your notes into quizzes
                </h1>
                <p className="mt-4 text-lg text-gray-600">
                    Paste or upload your study notes and get practice questions and
                    flashcards in seconds. See which topics need more revision.
                </p>
                <Link
                    to="/create"
                    className="inline-block mt-6 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
                    Get started
                </Link>
            </div> 

            <div className="flex-1 w-full max-w-md bg-white border border-gray-200 rounded-xl p-6">
                <p className="text-sm text-indigo-600 font-semibold">Pipelining</p>
                <p className="mt-2 font-medium text-gray-900">
                    What is the main benefit of instruction pipelining?
                </p>
                <div className="mt-4 flex flex-col gap-2">
                    <p className="border border-gray-200 rounded-lg px-3 py-2 text-gray-700">A. Lower power use</p>
                    <p className="border border-green-500 bg-green-50 rounded-lg px-3 py-2 text-green-700">B. Higher throughput</p>
                    <p className="border border-gray-200 rounded-lg px-3 py-2 text-gray-700">C. Smaller memory</p>
                    <p className="border border-gray-200 rounded-lg px-3 py-2 text-gray-700">D. Fewer registers</p>
                </div>
            </div>
        </section> 
    )
}

export default Hero