// Reusable Product Card Component

import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  showSource?: boolean
}

export default function ProductCard({ product, showSource = false }: ProductCardProps) {
  return (
    <div className="product-card">
      {product.image && (
        <div className="product-image">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
      )}
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        
        {product.brand && <p className="product-brand">{product.brand}</p>}
        
        {product.variant && <p className="product-variant">{product.variant}</p>}
        
        <div className="price-info">
          <span className="current-price">{product.price}</span>
          {product.mrp && product.mrp !== product.price && (
            <span className="original-price">{product.mrp}</span>
          )}
        </div>
        
        {product.offer_tag && (
          <div className="offer-tag">{product.offer_tag}</div>
        )}
        
        <div className="product-status">
          <span className={`availability ${product.available ? 'available' : 'unavailable'}`}>
            {product.available ? `✅ In Stock${product.inventory ? ` (${product.inventory})` : ''}` : '❌ Out of Stock'}
          </span>
        </div>

        {showSource && product.source && (
          <div className="product-source">
            <span className="source-badge">{product.source}</span>
          </div>
        )}
      </div>
    </div>
  )
}
