import { photoUrl } from '../assets'

export default function About() {
  return (
    <main>
      <section className="page-heading"><div className="container"><p className="eyebrow">About us</p><h1>Essence of Earth</h1></div></section>
      <section className="section about-story">
        <div className="container story-grid">
          <img src={photoUrl('images/IMG_3839.jpg')} alt="Handcrafted soap-making process" loading="lazy" />
          <div>
            <p className="eyebrow">Why it began</p>
            <p>making gentle products for family,wanting to avoid harsh chemicals, or turning a passion into a craft</p>
          </div>
        </div>
      </section>
      <section className="section blush-section">
        <div className="container three-column">
          <div><p className="eyebrow">Ingredients</p><h2>Chosen with care</h2><p>Details coming soon.</p></div>
          <div><p className="eyebrow">Small batches</p><h2>Crafted by hand</h2><p>Details coming soon.</p></div>
          <div><p className="eyebrow">Promise</p><h2>Pure by Nature</h2><p>Details coming soon.</p></div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="eyebrow">Behind the scenes</p>
          <h2>In the making</h2>
          <div className="process-grid">
            <img src={photoUrl('images/IMG_3838.jpg')} alt="Behind the scenes of handmade products" loading="lazy" />
            <img src={photoUrl('images/IMG_3840.jpg')} alt="Handcrafted products and process" loading="lazy" />
          </div>
        </div>
      </section>
    </main>
  )
}
