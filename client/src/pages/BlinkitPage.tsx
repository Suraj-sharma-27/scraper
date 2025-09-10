// Blinkit Page Component

import { useState } from 'react'
import type { LocationData, Product } from '../types'
import LocationSearch from '../components/LocationSearch'
import ProductSearch from '../components/ProductSearch'
import ProductGrid from '../components/ProductGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import apiService from '../services/apiService'

export default function BlinkitPage() {
  const [confirmedLocation, setConfirmedLocation] = useState<LocationData | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [productQuery, setProductQuery] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLocationConfirmed = (location: LocationData) => {
    setConfirmedLocation(location)
    setProducts([]) // Clear previous products when location changes
  }

  const handleProductsFound = (foundProducts: Product[], query: string) => {
    setProducts(foundProducts)
    setProductQuery(query)
  }

  const handleLoadingChange = (isLoading: boolean) => setLoading(isLoading)

  const searchBlinkitProducts = async (query: string, locationData?: LocationData) => {
    if (!locationData) {
      throw new Error('Location data is required for Blinkit search')
    }
    return await apiService.searchBlinkitProducts(query, locationData)
  }

  return (
    <div className="platform-page">
      <header className="platform-header">
        <h1>🛒 Blinkit Product Search</h1>
        <p>Search for products available on Blinkit with delivery availability</p>
      </header>

      {/* Step 1: Location Search */}
      <div className="search-section">
        <h2>📍 Step 1: Select Your Location</h2>
        <LocationSearch 
          onLocationConfirmed={handleLocationConfirmed}
        />

        {/* Show confirmed location */}
        {confirmedLocation && (
          <div className="selected-location">
            <h3>✅ Location Confirmed:</h3>
            <div className="location-details">
              <div className="location-title">{confirmedLocation.display_address.title}</div>
              <div className="location-subtitle">{confirmedLocation.display_address.description}</div>
              <div className="location-status">
                {confirmedLocation.is_serviceable && confirmedLocation.is_available ? 
                  '🟢 Blinkit Delivery Available' : '🔴 Blinkit Delivery Not Available'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Product Search */}
      {confirmedLocation && (
        <div className="search-section">
          <h2>🔍 Step 2: Search Products</h2>
          <ProductSearch
            onProductsFound={(products) => handleProductsFound(products, productQuery)}
            searchFunction={searchBlinkitProducts}
            locationData={confirmedLocation}
            placeholder="e.g., dal, rice, atta, milk, vegetables"
            disabled={!confirmedLocation.is_serviceable || !confirmedLocation.is_available}
            onLoadingChange={handleLoadingChange}
          />
          
          {(!confirmedLocation.is_serviceable || !confirmedLocation.is_available) && (
            <div className="warning-message">
              ⚠️ Blinkit delivery is not available at this location. Please try a different location.
            </div>
          )}
        </div>
      )}

      {/* Step 3: Results */}
      {loading && confirmedLocation && (
        <div style={{ padding: 18 }}>
          <LoadingSpinner message="Searching Blinkit..." />
          <div className="skeleton-grid">
            <div className="skeleton-card"><div className="skeleton-shimmer"/></div>
            <div className="skeleton-card"><div className="skeleton-shimmer"/></div>
            <div className="skeleton-card"><div className="skeleton-shimmer"/></div>
          </div>
        </div>
      )}

      {products.length > 0 && confirmedLocation && (
        <ProductGrid
          products={products}
          query={productQuery}
          location={confirmedLocation}
          title="🛒 Blinkit Products Found"
        />
      )}

      {/* No results message */}
      {productQuery && products.length === 0 && confirmedLocation && (
        <div className="no-results">
          <h3>No products found</h3>
          <p>Try searching with different keywords or check if the location has Blinkit delivery available.</p>
        </div>
      )}
    </div>
  )
}
