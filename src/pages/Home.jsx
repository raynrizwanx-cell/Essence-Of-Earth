import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductImage from '../components/ProductImage'
import { photoUrl } from '../assets'

const categories = [
  ['Soaps', photoUrl('Essence Of Earth/Soap/Avocardo soap.jpg')],
  ['Cold Processed', photoUrl('Essence Of Earth/Cold Prosseced/Lavender/Lavender CP .JPG')],
  ['Candles', photoUrl('Essence Of Earth/Candles/rose candle/Candle Rose.JPG')],
  ['Lip Balm', photoUrl('Essence Of Earth/Lib bam/Beetroot lipbalm.jpg')],
  ['Body Scrub', photoUrl('Essence Of Earth/Body Scrub/Coffee Scrub.jpg')],
  ['Body Butter', photoUrl('Essence Of Earth/body butter/Rose/Body Butter bar.JPG')],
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
            src={photoUrl('Essence Of Earth/other images/home.png')}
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
                {image ? <img src={image} alt="" loading="lazy" /> : <div className="image-placeholder"><span>Image coming soon</span></div>}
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
          <img src={photoUrl('images/IMG_3838.jpg')} alt="Essence of Earth handmade process" loading="lazy" />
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
