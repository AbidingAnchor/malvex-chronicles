import { Link } from 'react-router-dom'

function Landing() {
  return (
    <main className="landing-page">
      <section className="landing-hero" aria-labelledby="landing-title">
        <p className="eyebrow">An AI-Forged Medieval Chronicle</p>
        <h1 id="landing-title">MALVEX</h1>
        <p className="landing-subtitle">Chronicles of the Dark Crownlands</p>
        <p className="hero-copy">
          Enter a realm of candlelit courts, ruined keeps, and choices that echo through the crownlands.
        </p>
        <Link className="primary-link" to="/create">
          Enter The Crownlands
        </Link>
      </section>
    </main>
  )
}

export default Landing
