// Product Grid Component

import type { Product, LocationData } from '../types'
import ProductCard from './ProductCard'

interface ProductGridProps {
  products: Product[]
  query: string
  location?: LocationData | string
  showSource?: boolean
  title?: string
}

export default function ProductGrid({ 
  products, 
  query, 
  location, 
  showSource = false,
  title = "🛒 Products Found"
}: ProductGridProps) {
  if (products.length === 0) {
    return null
  }

  const locationText = typeof location === 'string' ? location : location?.display_address?.title || 'Unknown'

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>{title} ({products.length})</h2>
        <div className="results-meta">
          <p>Location: {locationText}</p>
          <p>Search: {query}</p>
        </div>
      </div>

      <div className="products-grid">
        {products.map((product, index) => (
          <ProductCard 
            key={product.id || index} 
            product={product} 
            showSource={showSource}
          />
        ))}
      </div>
    </div>
  )
}
