import { useState } from 'react'
import './App.css'

interface LocationSuggestion {
  title: {
    text: string
  }
  subtitle: {
    text: string
  }
  meta: {
    place_id: string
    session_token: string
  }
}

interface LocationData {
  is_serviceable: boolean
  is_available: boolean
  coordinate: {
    lat: number
    lon: number
  }
  locality: string
  city: string
  display_address: {
    title: string
    description: string
  }
}

interface Product {
  id: string
  name: string
  brand: string
  price: string
  mrp: string
  variant: string
  image: string
  inventory: number
  available: boolean
  offer_tag?: string
}

function App() {
  // Step 1: Location Search
  const [locationQuery, setLocationQuery] = useState('')
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([])
  const [sessionToken, setSessionToken] = useState<string>('')
  
  // Step 2: Location Confirmation
  const [selectedLocation, setSelectedLocation] = useState<LocationSuggestion | null>(null)
  const [confirmedLocation, setConfirmedLocation] = useState<LocationData | null>(null)
  
  // Step 3: Product Search
  const [productQuery, setProductQuery] = useState('')
  const [products, setProducts] = useState<Product[]>([])
  
  // UI States
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Step 1: Search locations
  const searchLocation = async () => {
    if (!locationQuery.trim()) {
      setError('Please enter a location to search')
      return
    }

    setLoading(true)
    setError(null)
    setSuggestions([])

    try {
      const response = await fetch('http://localhost:3000/api/location/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: locationQuery.trim() })
      })

      const data = await response.json()

      if (data.success) {
        setSuggestions(data.suggestions)
        setSessionToken(data.sessionToken)
        console.log('Session Token:', data.sessionToken)
      } else {
        setError(data.error || 'Location search failed')
      }
    } catch (err) {
      setError('Failed to connect to API. Make sure the server is running on port 3000')
      console.error('API Error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Step 2: Confirm location selection
  const confirmLocation = async (suggestion: LocationSuggestion) => {
    setSelectedLocation(suggestion)
    setSuggestions([])
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:3000/api/location/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          place_id: suggestion.meta.place_id,
          title: suggestion.title.text,
          description: suggestion.subtitle?.text || '',
          session_token: sessionToken
        })
      })

      const data = await response.json()

      if (data.success) {
        setConfirmedLocation(data.locationData)
        console.log('Location confirmed:', data.locationData)
      } else {
        setError(data.error || 'Location confirmation failed')
      }
    } catch (err) {
      setError('Failed to confirm location')
      console.error('Location confirmation error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Step 3: Search products
  const searchProducts = async () => {
    if (!productQuery.trim()) {
      setError('Please enter a product to search')
      return
    }

    if (!confirmedLocation) {
      setError('Please select and confirm a location first')
      return
    }

    setLoading(true)
    setError(null)
    setProducts([])

    try {
      const response = await fetch('http://localhost:3000/api/products/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: productQuery.trim(),
          location_data: confirmedLocation
        })
      })

      const data = await response.json()

      if (data.success) {
        setProducts(data.products)
        console.log('Products found:', data.products.length)
      } else {
        setError(data.error || 'Product search failed')
      }
    } catch (err) {
      setError('Failed to search products')
      console.error('Product search error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>� Blinkit Location Search</h1>
        <p>Search for locations to check Blinkit delivery availability</p>
      </header>

      <div className="search-container">
        <div className="input-group">
          <div className="input-field">
            <label htmlFor="location">� Search Location</label>
            <input
              id="location"
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="e.g., Badarpur, Koramangala, Gurgaon"
              disabled={loading}
              onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
            />
          </div>
        </div>

        <button 
          onClick={searchLocation}
          disabled={loading || !locationQuery.trim()}
          className="search-button"
        >
          {loading ? 'Searching...' : 'Search Locations'}
        </button>

        {/* Location Suggestions Dropdown */}
        {suggestions.length > 0 && (
          <div className="suggestions-dropdown">
            <h3>📍 Select a location:</h3>
            {suggestions.map((suggestion, index) => (
              <div 
                key={index}
                className="suggestion-item"
                onClick={() => confirmLocation(suggestion)}
              >
                <div className="suggestion-title">{suggestion.title.text}</div>
                <div className="suggestion-subtitle">{suggestion.subtitle?.text || 'No description'}</div>
              </div>
            ))}
          </div>
        )}

        {/* Confirmed Location */}
        {confirmedLocation && (
          <div className="selected-location">
            <h3>✅ Location Confirmed:</h3>
            <div className="location-details">
              <div className="location-title">{confirmedLocation.display_address.title}</div>
              <div className="location-subtitle">{confirmedLocation.display_address.description}</div>
              <div className="location-status">
                {confirmedLocation.is_serviceable && confirmedLocation.is_available ? 
                  '🟢 Delivery Available' : '🔴 Delivery Not Available'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Product Search */}
      {confirmedLocation && (
        <div className="search-container">
          <h2>🔍 Step 2: Search Products</h2>
          <div className="input-group">
            <div className="input-field">
              <label htmlFor="product">Search Product</label>
              <input
                id="product"
                type="text"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder="e.g., dal, rice, atta, milk"
                disabled={loading}
                onKeyPress={(e) => e.key === 'Enter' && searchProducts()}
              />
            </div>
          </div>

          <button 
            onClick={searchProducts}
            disabled={loading || !productQuery.trim()}
            className="search-button"
          >
            {loading ? 'Searching...' : 'Search Products'}
          </button>
        </div>
      )}

      {error && (
        <div className="error-message">
          ❌ {error}
        </div>
      )}

      {/* Step 3: Product Results */}
      {products.length > 0 && (
        <div className="results-container">
          <div className="results-header">
            <h2>🛒 Products Found ({products.length})</h2>
            <p>Location: {confirmedLocation?.display_address.title}</p>
            <p>Search: {productQuery}</p>
          </div>

          <div className="products-grid">
            {products.map((product, index) => (
              <div key={product.id || index} className="product-card">
                {product.image && (
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                )}
                
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  {product.brand && <p className="product-brand">{product.brand}</p>}
                  <p className="product-variant">{product.variant}</p>
                  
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
                      {product.available ? `✅ In Stock (${product.inventory})` : '❌ Out of Stock'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
