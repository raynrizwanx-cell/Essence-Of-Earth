import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductImage from '../components/ProductImage'

const categories = [
  ['Soaps', 'catalog/soap-avocardo.jpg'],
  ['Cold Processed', 'catalog/cold-lavender-cp.jpg'],
  ['Candles', 'catalog/candles-candle-rose.jpg'],
  ['Lip Balm', 'catalog/lip-balm-beetroot.jpg'],
  ['Body Scrub', 'catalog/body-scrub-coffee-scrub.jpg'],
  ['Body Butter', 'catalog/body-butter-rose.jpg'],
]

export default function Home() {
  const featured = products.filter((product) => product.category === 'Soaps').slice(0, 3)

  return (
    <main>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Essence of Earth</p>
            <h1>Pure by Nature,<br /><em>Crafted by hand.</em></h1>
            <Link className="button" to="/shop">Shop products</Link>
          </div>
          <img
            className="hero-image"
            src="/images/home.png"
            alt="Essence of Earth collection"
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Explore</p>
          <h2>Our categories</h2>
          <div className="category-grid">
            {categories.map(([name, image]) => (
              <Link className="category-card" key={name} to={`/shop?category=${encodeURIComponent(name)}`}>
                {image ? <img src={`/images/${image}`} alt="" loading="lazy" /> : <div className="image-placeholder"><span>Image coming soon</span></div>}
                <span>{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <div className="section-heading">
            <div><p className="eyebrow">Handcrafted soaps</p><h2>A few favourites</h2></div>
            <Link className="text-link" to="/shop">View all</Link>
          </div>
          <div className="product-grid">
            {featured.map((product) => (
              <Link className="product-card" key={product.id} to={`/shop?product=${encodeURIComponent(product.id)}`}>
                <ProductImage product={product} />
                <h3>{product.name}</h3>
                {product.description && <p>{product.description}</p>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="container story-grid">
          <img src="/images/IMG_3838.jpg" alt="Essence of Earth handmade process" loading="lazy" />
          <div>
            <p className="eyebrow">Our story</p>
            <h2>Making gentle products for family</h2>
            <p>making gentle products for family,wanting to avoid harsh chemicals, or turning a passion into a craft</p>
            <Link className="text-link" to="/about">About us</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
