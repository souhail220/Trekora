import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'

const categories = ['All', 'Hiking', 'Camping', 'Trekking', 'Adventure'] as const
type Category = (typeof categories)[number]

const experiences = [
  { name: 'Zaghouan', type: 'Hiking', place: 'Zaghouan · 1 day', image: 'photo-1551632811-561732d1e306', alt: 'Hikers following a mountain trail' },
  { name: 'Djebel Chaambi', type: 'Trekking', place: 'Kasserine · 2 days', image: 'photo-1464822759023-fed622ff2c3b', alt: 'Mountain peaks in the morning light' },
  { name: 'Camp under the pines', type: 'Camping', place: 'Aïn Draham · 2 days', image: 'photo-1478131143081-80f7f84ca84d', alt: 'Tent pitched in a quiet forest campsite' },
  { name: 'Into the Sahara', type: 'Adventure', place: 'Douz · 3 days', image: 'photo-1509316785289-025f5b846b35', alt: 'Golden dunes stretching into the desert' },
] as const

function App() {
  const [category, setCategory] = useState<Category>('All')
  const [search, setSearch] = useState('')
  const visibleExperiences = useMemo(() => experiences.filter((experience) => {
    const matchesCategory = category === 'All' || experience.type === category
    const matchesSearch = `${experience.name} ${experience.place} ${experience.type}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, search])

  return (
    <main className="page-shell" id="top">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Trekora home"><span className="brand-mark" aria-hidden="true">T</span><span>Trekora</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#experiences">Explore</a><a href="#categories">Activities</a><a href="#about">About</a>
        </nav>
        <a className="header-cta" href="#about">About Trekora <span aria-hidden="true">↗</span></a>
      </header>

      <section className="discovery-hero" aria-labelledby="hero-title">
        <p className="eyebrow"><span /> Tunisia, at your own pace</p>
        <h1 id="hero-title">Discover your next<br />adventure <em>outside.</em></h1>
        <p className="hero-description">Find hiking and camping experiences<br className="desktop-break" /> across Tunisia.</p>
        <form className="search-box" onSubmit={(event) => { event.preventDefault(); document.getElementById('experiences')?.scrollIntoView({ behavior: 'smooth' }) }}>
          <span aria-hidden="true" className="search-icon">⌕</span>
          <input aria-label="Search activities" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search activities or destinations..." />
          <button type="submit">Search <span aria-hidden="true">→</span></button>
        </form>
        <div className="hero-landscape" aria-hidden="true"><span className="sun" /><span className="ridge ridge-back" /><span className="ridge ridge-front" /></div>
      </section>

      <section className="category-bar" id="categories" aria-label="Filter activities">
        <span className="filter-label">Find your kind of wild</span>
        <div className="category-list">{categories.map((item) => <button key={item} type="button" className={category === item ? 'category-chip active' : 'category-chip'} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </section>

      <section className="experiences-section" id="experiences">
        <div className="section-heading"><div><p className="eyebrow">Go a little further</p><h2>Explore experiences</h2></div><a href="#destinations" className="all-link">View all <span aria-hidden="true">↗</span></a></div>
        <div className="experience-grid">
          {visibleExperiences.map((experience, index) => <article className={`experience-card experience-card-${index + 1}`} key={experience.name}>
            <img src={`https://images.unsplash.com/${experience.image}?auto=format&fit=crop&w=1200&q=85`} alt={experience.alt} />
            <span className="card-shade" />
            <span className="experience-meta"><span>{experience.type}</span><span>{experience.place}</span></span>
            <strong>{experience.name}</strong>
            <span className="card-arrow" aria-hidden="true">↗</span>
          </article>)}
          {visibleExperiences.length === 0 && <p className="empty-state">No experiences match that search yet. Try another destination or activity.</p>}
        </div>
      </section>

      <section className="destinations-section" id="destinations"><div><p className="eyebrow">Made for the curious</p><h2>Popular destinations</h2></div><p>From forested northern hills to the wide-open Sahara, Tunisia is closer to wild than you think.</p></section>
      <footer className="site-footer" id="about"><span>© 2026 Trekora</span><span>Find your way outside.</span><a href="#top">Back to top ↑</a></footer>
    </main>
  )
}

export default App
