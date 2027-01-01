import Hero from '../components/Hero.jsx'
import Card from '../components/Card.jsx'

function Home() {
  return (
    <>
      <Hero />

      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 text-center">How it works</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            title="1. Add your notes"
            description="Paste your notes or upload a .txt or text-based PDF file."/>
          <Card
            title="2. AI makes questions"
            description="Get multiple-choice questions with explanations, plus flashcards, tagged by topic."/>
          <Card
            title="3. Track weak topics"
            description="See your score for each topic and revise the ones you find hardest."
            buttonText="Try it now"
            buttonLink="/create"/>
        </div>
      </section>
    </>
  )
}

export default Home