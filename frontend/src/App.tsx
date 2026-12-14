import './App.css'

const trailImage =
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=85'

function App() {
  return (
    <main className="page-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Trekora home">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>Trekora</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#journeys">Journeys</a>
          <a href="#approach">Our approach</a>
          <a href="#journal">Field notes</a>
        </nav>
        <a className="header-cta" href="#journeys">
          Plan your trek <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero-section" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span /> Take the long way home</p>
          <h1>Find your way<br />back to <em>wild.</em></h1>
          <p className="hero-description">
            Thoughtful treks through landscapes that stay with you. Go slowly,
            travel lightly, and let the trail set the pace.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#journeys">
              Explore journeys <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#approach">How we travel <span aria-hidden="true">→</span></a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true">
              <span>H</span><span>M</span><span>A</span>
            </div>
            <p><strong>Small groups, lasting memories</strong><br />Led by people who call these places home</p>
          </div>
        </div>

        <div className="hero-visual">
          <img className="hero-image" src={trailImage} alt="Sunlit mountain peaks rising above a quiet alpine valley" />
          <div className="image-wash" />
          <div className="image-caption"><span>01 / 04</span><span>Atlas Mountains, Morocco</span></div>
          <div className="destination-card">
            <span className="card-label">A trail to begin with</span>
            <strong>Across the<br />High Atlas</strong>
            <span className="card-meta">6 days <i /> From $840</span>
            <a href="#journeys" aria-label="Explore Across the High Atlas">↗</a>
          </div>
          <span className="image-stamp">GO<br />GENTLY</span>
        </div>
      </section>

      <section className="promise-strip" id="approach" aria-label="Our travel principles">
        <p className="eyebrow">A different kind of outside</p>
        <div className="promise-items">
          <span><b>01</b> Locally led</span>
          <span><b>02</b> Leave it better</span>
          <span><b>03</b> Room to breathe</span>
        </div>
      </section>

      <section className="journey-teaser" id="journeys">
        <div>
          <p className="eyebrow">The good part starts here</p>
          <h2>Less checklist.<br /><em>More wonder.</em></h2>
        </div>
        <p id="journal" className="teaser-copy">Unhurried routes, welcoming places to stay, and the little moments between. Find a journey that feels like yours.</p>
        <a className="round-link" href="#top" aria-label="Back to the top">↑</a>
      </section>
    </main>
  )
}

export default App
