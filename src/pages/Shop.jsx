import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products } from '../data/products'
import ProductImage from '../components/ProductImage'
import { whatsappUrl } from '../utils'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const categoryParam = searchParams.get('category') || 'All'
  const productParam = searchParams.get('product')
  const [selectedId, setSelectedId] = useState(productParam)
  const selected = products.find((product) => product.id === (selectedId || productParam)) || null

  const filtered = useMemo(() => products.filter((product) => {
    const categoryMatches = categoryParam === 'All' || product.category === categoryParam
    const queryMatches = `${product.name} ${product.description || ''}`.toLowerCase().includes(query.toLowerCase())
    return categoryMatches && queryMatches
  }), [categoryParam, query])

  const chooseCategory = (category) => {
    setSearchParams(category === 'All' ? {} : { category })
  }

  return (
    <main>
      <section className="shop-heading">
        <div className="container shop-heading-inner">
          <div>
            <p className="eyebrow">The Essence Collection</p>
            <h1>Small-batch, beautifully made.</h1>
          </div>
          <p>Explore handcrafted soaps, cold processed bars, candles and everyday body rituals.</p>
        </div>
      </section>
      <section className="shop-section">
        <div className="container">
          <div className="shop-tools">
            <div className="category-filter" aria-label="Filter by category">
              {['All', 'Soaps', 'Cold Processed', 'Candles', 'Lip Balm', 'Body Scrub', 'Body Butter'].map((category) => (
                <button className={categoryParam === category ? 'active' : ''} type="button" key={category} onClick={() => chooseCategory(category)}>{category}</button>
              ))}
            </div>
            <label className="search-label">
              <span className="sr-only">Search products</span>
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
            </label>
          </div>
          <p className="results-count">{filtered.length} products</p>
          <div className="product-grid shop-grid">
            {filtered.map((product) => (
              <article className="product-card shop-product-card" key={product.id}>
                <button className="product-detail-button" type="button" onClick={() => setSelectedId(product.id)}>
                  <div className="shop-product-media">
                    <ProductImage product={product} />
                    <span className="product-category">{product.category}</span>
                  </div>
                  <div className="shop-product-title">
                    <h3>{product.name}</h3>
                    <span aria-hidden="true">View</span>
                  </div>
                </button>
                {product.description && <p>{product.description}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedId(null)}>
          <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
            <button className="modal-close" type="button" onClick={() => setSelectedId(null)}>Close</button>
            <ProductImage product={selected} />
            <div className="modal-copy">
              <p className="eyebrow">{selected.category}</p>
              <h2 id="detail-title">{selected.name}</h2>
              {[
                ['Description', selected.description],
                ['Scent notes', selected.scentNotes],
                ['Feel', selected.feel],
                ['Who it is best for', selected.whoFor],
                ['Ingredients', selected.ingredients],
                ['Benefits', selected.benefits],
                ['Allergens', selected.allergens],
                ['Best application', selected.application],
                ['Price', selected.price],
                ['Size', selected.size],
              ].map(([label, value]) => value ? <p key={label}><strong>{label}</strong><br />{value}</p> : null)}
              <a className="button" href={whatsappUrl(selected.name)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}
