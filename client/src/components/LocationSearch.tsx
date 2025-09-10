// Reusable Location Search Component

import { useState } from 'react'
import type { LocationSuggestion, LocationData } from '../types'
import apiService from '../services/apiService'

interface LocationSearchProps {
  onLocationConfirmed: (location: LocationData) => void
  disabled?: boolean
}

export default function LocationSearch({ onLocationConfirmed, disabled = false }: LocationSearchProps) {
  const [locationQuery, setLocationQuery] = useState('')
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([])
  const [sessionToken, setSessionToken] = useState<string>('')
  const [selectedLocation, setSelectedLocation] = useState<LocationSuggestion | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchLocation = async () => {
    if (!locationQuery.trim()) {
      setError('Please enter a location to search')
      return
    }

    setLoading(true)
    setError(null)
    setSuggestions([])

    try {
      const data = await apiService.searchLocation(locationQuery)

      if (data.success) {
        setSuggestions(data.suggestions)
        setSessionToken(data.sessionToken)
      } else {
        setError('Location search failed')
      }
    } catch (err) {
      setError('Failed to connect to API. Make sure the server is running on port 3000')
      console.error('API Error:', err)
    } finally {
      setLoading(false)
    }
  }

  // Keep search triggered only by button click or Enter key

  const confirmLocation = async (suggestion: LocationSuggestion) => {
    setSelectedLocation(suggestion)
    setSuggestions([])
    setLoading(true)
    setError(null)

    try {
      const tokenToUse = suggestion.meta?.session_token || sessionToken
      const data = await apiService.confirmLocation(
        suggestion.meta.place_id,
        suggestion.title.text,
        suggestion.subtitle?.text || '',
        tokenToUse
      )

      if (data.success) {
        onLocationConfirmed(data.locationData)
        console.log('Location confirmed:', data.locationData)
      } else {
        setError('Location confirmation failed')
      }
    } catch (err) {
      setError('Failed to confirm location')
      console.error('Location confirmation error:', err)
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setLocationQuery('')
    setSuggestions([])
    setSelectedLocation(null)
    setError(null)
  }

  return (
    <div className="location-search">
      <div className="input-group">
        <div className="input-field">
          <label htmlFor="location">📍 Search Location</label>
          <input
            id="location"
            type="text"
            value={locationQuery}
            onChange={(e) => setLocationQuery(e.target.value)}
            placeholder="e.g., Badarpur, Koramangala, Gurgaon"
            disabled={loading || disabled}
            onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
          />
        </div>
      </div>

      <div className="button-group">
        <button 
          onClick={searchLocation}
          disabled={loading || !locationQuery.trim() || disabled}
          className="search-button"
        >
          {loading ? 'Searching...' : 'Search Locations'}
        </button>
        
        {(suggestions.length > 0 || selectedLocation) && (
          <button 
            onClick={reset}
            className="reset-button"
            disabled={loading}
          >
            Reset
          </button>
        )}
      </div>

      {error && (
        <div className="error-message">
          ❌ {error}
        </div>
      )}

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
    </div>
  )
}
