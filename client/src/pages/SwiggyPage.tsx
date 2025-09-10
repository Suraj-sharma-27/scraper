// Swiggy Instamart Page Component

import { useState } from 'react'
import { apiService } from '../services/apiService'
import ProductSearch from '../components/ProductSearch'
import ProductGrid from '../components/ProductGrid'
import LoadingSpinner from '../components/LoadingSpinner'
import type { SwiggyLocationSuggestion, SwiggyLocationData, Product } from '../types'

export default function SwiggyPage() {
  const [locationQuery, setLocationQuery] = useState('')
  const [locationSuggestions, setLocationSuggestions] = useState<SwiggyLocationSuggestion[]>([])
  const [selectedLocation, setSelectedLocation] = useState<SwiggyLocationData | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [isLocationLoading, setIsLocationLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lastQuery, setLastQuery] = useState('')

  // Search for location suggestions
  const handleLocationSearch = async () => {
    if (!locationQuery.trim()) {
      setError('Please enter a location to search')
      return
    }

    setIsLocationLoading(true)
    setError(null)
    
    try {
      const response = await apiService.searchSwiggyLocations(locationQuery)
      if (response.success && response.data) {
        setLocationSuggestions(response.data)
      } else {
        setError(response.error || 'Failed to search locations')
        setLocationSuggestions([])
      }
    } catch {
      setError('Network error while searching locations')
      setLocationSuggestions([])
    } finally {
      setIsLocationLoading(false)
    }
  }

  // Select a location and get its details
  const handleLocationSelect = async (suggestion: SwiggyLocationSuggestion) => {
    setIsLocationLoading(true)
    setError(null)
    
    try {
      const response = await apiService.getSwiggyLocationDetails(
        suggestion.lat,
        suggestion.lng,
        suggestion.place_id
      )
      
      if (response.success && response.data) {
        setSelectedLocation(response)
        setLocationSuggestions([]) // Clear suggestions after selection
      } else {
        setError('Failed to get location details')
      }
    } catch {
      setError('Network error while getting location details')
    } finally {
      setIsLocationLoading(false)
    }
  }

  // Search products using the ProductSearch component pattern
  const searchSwiggyProducts = async (query: string) => {
    if (!selectedLocation) {
      throw new Error('Please select a location first')
    }

    setLastQuery(query)
    const response = await apiService.searchSwiggyProducts(
      query,
      selectedLocation.data.lat,
      selectedLocation.data.lng
    )
    
    if (response.success && response.data) {
      return { success: true, products: response.data }
    } else {
      return { success: false, error: response.error || 'Failed to search products' }
    }
  }

  // Clear location selection
  const handleLocationClear = () => {
    setSelectedLocation(null)
    setProducts([])
    setLocationSuggestions([])
    setLocationQuery('')
    setError(null)
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">🟠 Swiggy Instamart</h1>
        <p className="page-description">
          Search groceries on Swiggy Instamart with location-based results
        </p>
      </div>

      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
        </div>
      )}

      {/* Location Selection */}
      <div className="search-section">
        <h2 className="section-title">📍 Select Location</h2>
        
        {!selectedLocation ? (
          <div className="location-search">
            <div className="input-group">
              <div className="input-field">
                <label htmlFor="location">📍 Search Location</label>
                <input
                  id="location"
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="e.g., Koramangala, Bangalore"
                  disabled={isLocationLoading}
                  onKeyPress={(e) => e.key === 'Enter' && handleLocationSearch()}
                />
              </div>
            </div>

            <div className="button-group">
              <button 
                onClick={handleLocationSearch}
                disabled={isLocationLoading || !locationQuery.trim()}
                className="search-button"
              >
                {isLocationLoading ? 'Searching...' : 'Search Locations'}
              </button>
            </div>

            {/* Location Suggestions */}
            {locationSuggestions.length > 0 && (
              <div className="suggestions-dropdown">
                <h3>📍 Select a location:</h3>
                {locationSuggestions.map((suggestion, index) => (
                  <div 
                    key={index}
                    className="suggestion-item"
                    onClick={() => handleLocationSelect(suggestion)}
                  >
                    <div className="suggestion-title">{suggestion.address_line_1}</div>
                    <div className="suggestion-subtitle">{suggestion.area}, {suggestion.city}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="selected-location">
            <div className="location-info">
              <h3>{selectedLocation.data.name}</h3>
              <p>{selectedLocation.data.complete_address}</p>
              <small>📍 {selectedLocation.data.lat}, {selectedLocation.data.lng}</small>
            </div>
            <button 
              onClick={handleLocationClear}
              className="clear-button"
            >
              Change Location
            </button>
          </div>
        )}
      </div>

      {/* Product Search */}
      {selectedLocation && (
        <div className="search-section">
          <h2 className="section-title">🔍 Search Products</h2>
          <ProductSearch
            onProductsFound={setProducts}
            searchFunction={searchSwiggyProducts}
            placeholder="Search for groceries (e.g., milk, bread, fruits)"
            disabled={!selectedLocation}
          />
        </div>
      )}

      {/* Loading State */}
      {isLocationLoading && (
        <LoadingSpinner message="Finding locations..." />
      )}

      {/* Products Grid */}
      {products.length > 0 && selectedLocation && (
        <div className="results-section">
          <ProductGrid 
            products={products} 
            query={lastQuery}
            location={selectedLocation.data.complete_address}
            title="🛒 Found products on Swiggy Instamart"
          />
        </div>
      )}

      {/* Empty State */}
      {products.length === 0 && selectedLocation && !isLocationLoading && (
        <div className="empty-state">
          <p>🔍 Search for products to see results</p>
        </div>
      )}
    </div>
  )
}
