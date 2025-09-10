// Zepto Page Component

import { useState } from 'react'
import type { Product } from '../types'
import ProductSearch from '../components/ProductSearch'
import ProductGrid from '../components/ProductGrid'
import apiService from '../services/apiService'

export default function ZeptoPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [productQuery, setProductQuery] = useState('')
  const [searchAttempted, setSearchAttempted] = useState(false)

  const handleProductsFound = (foundProducts: Product[], query: string) => {
    setProducts(foundProducts)
    setProductQuery(query)
    setSearchAttempted(true)
  }

  const searchZeptoProducts = async (query: string) => {
    return await apiService.searchZeptoProducts(query)
  }

  return (
    <div className="platform-page">
      <header className="platform-header">
        <h1>⚡ Zepto Product Search</h1>
        <p>Search for products available on Zepto (10-minute delivery)</p>
        
        <div className="platform-info">
          <div className="info-card">
            <h3>🛡️ Cloudflare Bypass</h3>
            <p>This page uses advanced techniques to bypass Zepto's Cloudflare protection. 
               If searches fail, it will automatically try multiple strategies.</p>
          </div>
          
          <div className="info-card">
            <h3>📍 Location Independence</h3>
            <p>Zepto searches don't require location confirmation. 
               Products shown may vary based on your actual delivery location.</p>
          </div>
        </div>
      </header>

      {/* Product Search */}
      <div className="search-section">
        <h2>🔍 Search Zepto Products</h2>
        <ProductSearch
          onProductsFound={(products) => handleProductsFound(products, productQuery)}
          searchFunction={searchZeptoProducts}
          placeholder="e.g., dal, rice, snacks, beverages, instant food"
        />
        
        <div className="search-tips">
          <h4>💡 Search Tips:</h4>
          <ul>
            <li>Try specific product names like "Maggi noodles" or "Amul milk"</li>
            <li>Search for categories like "fruits", "vegetables", "snacks"</li>
            <li>If search fails, wait a moment and try again (Cloudflare protection)</li>
          </ul>
        </div>
      </div>

      {/* Results */}
      {products.length > 0 && (
        <ProductGrid
          products={products}
          query={productQuery}
          location="Zepto (Location-based delivery)"
          title="⚡ Zepto Products Found"
          showSource={true}
        />
      )}

      {/* No results message */}
      {searchAttempted && products.length === 0 && productQuery && (
        <div className="no-results">
          <h3>😔 No products found or Cloudflare blocked the request</h3>
          <div className="troubleshooting">
            <h4>🔧 Troubleshooting:</h4>
            <ul>
              <li>Wait 10-30 seconds and try again</li>
              <li>Try simpler search terms (e.g., "rice" instead of "basmati rice")</li>
              <li>Zepto's Cloudflare protection may be blocking automated requests</li>
              <li>Check the console for detailed error messages</li>
            </ul>
          </div>
        </div>
      )}

      {/* Status indicator */}
      <div className="status-section">
        <h3>🔄 API Status</h3>
        <div className="status-indicators">
          <div className="status-item">
            <span className="status-dot green"></span>
            <span>Backend Connected</span>
          </div>
          <div className="status-item">
            <span className="status-dot yellow"></span>
            <span>Cloudflare Bypass Active</span>
          </div>
        </div>
      </div>
    </div>
  )
}
