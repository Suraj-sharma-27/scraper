// Compare Page Component - Compare prices between platforms

import { useState } from 'react'
import type { LocationData, Product, ComparisonData } from '../types'
import LocationSearch from '../components/LocationSearch'
import ProductSearch from '../components/ProductSearch'
import ProductCard from '../components/ProductCard'
import apiService from '../services/apiService'

export default function ComparePage() {
  const [confirmedLocation, setConfirmedLocation] = useState<LocationData | null>(null)
  const [productQuery, setProductQuery] = useState('')
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null)
  const [loading, setLoading] = useState(false)

  const handleLocationConfirmed = (location: LocationData) => {
    setConfirmedLocation(location)
    setComparisonData(null) // Clear previous comparison when location changes
  }

  const compareProducts = async (query: string) => {
    setLoading(true)
    setProductQuery(query)
    
    try {
      const data = await apiService.compareProducts(query, confirmedLocation || undefined)
      setComparisonData(data as unknown as ComparisonData)
      return { success: true, products: [] } // Return expected format for ProductSearch
    } catch (error) {
      console.error('Comparison failed:', error)
      return { success: false, error: 'Comparison failed' }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="platform-page">
      <header className="platform-header">
        <h1>⚖️ Price Comparison</h1>
        <p>Compare prices between Blinkit, Zepto, and Swiggy Instamart</p>
      </header>

      {/* Step 1: Location (Optional for comparison) */}
      <div className="search-section">
        <h2>📍 Step 1: Select Location (Optional)</h2>
        <p>Location is required for Blinkit and Swiggy, but optional for Zepto comparison</p>
        <LocationSearch 
          onLocationConfirmed={handleLocationConfirmed}
        />

        {confirmedLocation && (
          <div className="selected-location">
            <h3>✅ Location Set:</h3>
            <div className="location-details">
              <div className="location-title">{confirmedLocation.display_address.title}</div>
              <div className="location-subtitle">{confirmedLocation.display_address.description}</div>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Product Search and Comparison */}
      <div className="search-section">
        <h2>🔍 Step 2: Compare Products</h2>
        <ProductSearch
          onProductsFound={() => {}} // We handle results differently for comparison
          searchFunction={compareProducts}
          locationData={confirmedLocation || undefined}
          placeholder="e.g., dal, rice, atta, milk - compare across platforms"
        />
      </div>

      {/* Comparison Results */}
      {comparisonData && (
        <div className="comparison-results">
          <div className="comparison-header">
            <h2>⚖️ Price Comparison Results</h2>
            <p>Search: <strong>{productQuery}</strong></p>
            <p>Location: <strong>{confirmedLocation?.display_address.title || 'Default location'}</strong></p>
          </div>

          <div className="platform-comparison">
            {/* Blinkit Results */}
            <div className="platform-section">
              <h3>🛒 Blinkit ({comparisonData.summary?.totalBlinkit || 0} products)</h3>
              {comparisonData.platforms?.blinkit?.success ? (
                <div className="products-grid">
                  {comparisonData.platforms.blinkit.products?.map((product: Product, index: number) => (
                    <ProductCard key={product.id || index} product={{...product, source: 'Blinkit'}} showSource={true} />
                  ))}
                </div>
              ) : (
                <div className="platform-error">
                  ❌ Blinkit: {comparisonData.platforms?.blinkit?.error || 'Failed to fetch'}
                </div>
              )}
            </div>

            {/* Zepto Results */}
            <div className="platform-section">
              <h3>⚡ Zepto ({comparisonData.summary?.totalZepto || 0} products)</h3>
              {comparisonData.platforms?.zepto?.success ? (
                <div className="products-grid">
                  {comparisonData.platforms.zepto.products?.map((product: Product, index: number) => (
                    <ProductCard key={product.id || index} product={{...product, source: 'Zepto'}} showSource={true} />
                  ))}
                </div>
              ) : (
                <div className="platform-error">
                  ❌ Zepto: {comparisonData.platforms?.zepto?.error || 'Failed to fetch'}
                </div>
              )}
            </div>

            {/* Swiggy Results */}
            <div className="platform-section">
              <h3>🟠 Swiggy Instamart ({comparisonData.summary?.totalSwiggy || 0} products)</h3>
              {comparisonData.platforms?.swiggy?.success ? (
                <div className="products-grid">
                  {comparisonData.platforms.swiggy.products?.map((product: Product, index: number) => (
                    <ProductCard key={product.id || index} product={{...product, source: 'Swiggy'}} showSource={true} />
                  ))}
                </div>
              ) : (
                <div className="platform-error">
                  ❌ Swiggy: {comparisonData.platforms?.swiggy?.error || 'Failed to fetch'}
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="comparison-summary">
            <h3>📊 Summary</h3>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-label">Blinkit Products:</span>
                <span className="stat-value">{comparisonData.summary?.totalBlinkit || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Zepto Products:</span>
                <span className="stat-value">{comparisonData.summary?.totalZepto || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Swiggy Products:</span>
                <span className="stat-value">{comparisonData.summary?.totalSwiggy || 0}</span>
              </div>
              <div className="stat">
                <span className="stat-label">All Successful:</span>
                <span className="stat-value">{comparisonData.summary?.allSuccessful ? '✅ Yes' : '❌ No'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading && (
        <div className="loading-message">
          <p>🔄 Comparing prices across platforms...</p>
          <p><small>This may take a few seconds due to Cloudflare protection</small></p>
        </div>
      )}
    </div>
  )
}
