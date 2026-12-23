export default function ProductImage({ product, className = '' }) {
  if (!product.image) {
    return (
      <div className={`image-placeholder ${className}`} role="img" aria-label={`Image for ${product.name} not supplied`}>
        <span>Image coming soon</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={product.image}
      alt={`${product.name} by Essence of Earth`}
      loading="lazy"
    />
  )
}
