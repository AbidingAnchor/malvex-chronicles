import { useNavigate } from 'react-router-dom'

const STORAGE_KEY = 'malvex-character'

function GameOver() {
  const navigate = useNavigate()

  function handleRestart() {
    localStorage.removeItem(STORAGE_KEY)
    navigate('/create')
  }

  return (
    <main className="game-over-page">
      <section className="game-over-panel" aria-labelledby="game-over-title">
        <p className="eyebrow">Malvex: Chronicles of the Dark Crownlands</p>
        <h1 id="game-over-title">You Have Fallen</h1>
        <p className="hero-copy">
          Your name is carved into the cold stones of the Dark Crownlands, but another fate may yet be written.
        </p>
        <button className="primary-button restart-button" type="button" onClick={handleRestart}>
          Begin Again
        </button>
      </section>
    </main>
  )
}

export default GameOver
