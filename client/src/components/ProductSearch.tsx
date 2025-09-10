// Reusable Product Search Component

import { useState } from 'react'
import type { Product, LocationData } from '../types'

interface ProductSearchProps {
  // products and optional query (query provided by ProductSearch when calling)
  onProductsFound: (products: Product[], query?: string) => void
  searchFunction: (query: string, locationData?: LocationData) => Promise<{ success: boolean; products?: Product[]; error?: string }>
  locationData?: LocationData
  placeholder?: string
  disabled?: boolean
  onLoadingChange?: (loading: boolean) => void
}

export default function ProductSearch({ 
  onProductsFound, 
  searchFunction, 
  locationData, 
  placeholder = "e.g., dal, rice, atta, milk",
  disabled = false 
  , onLoadingChange
}: ProductSearchProps) {
  const [productQuery, setProductQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchProducts = async () => {
    if (!productQuery.trim()) {
      setError('Please enter a product to search')
      return
    }

  setLoading(true)
  if (onLoadingChange) onLoadingChange(true)
    setError(null)

    try {
      const data = await searchFunction(productQuery, locationData)

      if (data.success) {
        onProductsFound(data.products || [], productQuery)
        console.log('Products found:', data.products?.length || 0)
      } else {
        setError(data.error || 'Product search failed')
        onProductsFound([], productQuery)
      }
    } catch (err) {
      setError('Failed to search products')
      console.error('Product search error:', err)
      onProductsFound([])
    } finally {
      setLoading(false)
      if (onLoadingChange) onLoadingChange(false)
    }
  }

  const reset = () => {
    setProductQuery('')
    setError(null)
    onProductsFound([])
  }

  return (
    <div className="product-search">
      <div className="input-group">
        <div className="input-field">
          <label htmlFor="product">🔍 Search Products</label>
          <input
            id="product"
            type="text"
            value={productQuery}
            onChange={(e) => setProductQuery(e.target.value)}
            placeholder={placeholder}
            disabled={loading || disabled}
            onKeyPress={(e) => e.key === 'Enter' && searchProducts()}
          />
        </div>
      </div>

      <div className="button-group">
        <button 
          onClick={searchProducts}
          disabled={loading || !productQuery.trim() || disabled}
          className="search-button"
        >
          {loading ? 'Searching...' : 'Search Products'}
        </button>
        
        {productQuery && (
          <button 
            onClick={reset}
            className="reset-button"
            disabled={loading}
          >
            Clear
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          ❌ {error}
        </div>
      )}
    </div>
  )
}
