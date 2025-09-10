// API service layer for all backend communications

import type { LocationData, LocationSearchResponse, ProductSearchResponse, SwiggyLocationSuggestion, SwiggyLocationData, Product } from '../types'

const API_BASE_URL = 'http://localhost:3000/api'

class ApiService {
  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers
        },
        ...options
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error)
      throw error
    }
  }

  // Location APIs
  async searchLocation(query: string): Promise<LocationSearchResponse> {
    const res = await this.request('/location/search', {
      method: 'POST',
      body: JSON.stringify({ query: query.trim(), lat: '28.4652382', lng: '77.0615957' })
    })

    // Map Blinkit backend response into LocationSearchResponse shape
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const anyRes: any = res
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (anyRes && anyRes.success && anyRes.data && anyRes.data.ui_data) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const suggestions = (anyRes.data.ui_data.suggestions || []).map((s: any) => ({
        title: s.title || { text: '' },
        subtitle: s.subtitle || { text: '' },
        left_image: s.left_image || null,
        meta: s.meta || {}
      }))

      return {
        success: true,
        suggestions,
        sessionToken: anyRes.data.postback_query_params?.session_token || ''
      }
    }

    return { success: false, suggestions: [], sessionToken: '' }
  }

  async confirmLocation(
    placeId: string, 
    title: string, 
    description: string, 
    sessionToken: string
  ): Promise<{ success: boolean; locationData: LocationData }> {
    return this.request('/location/confirm', {
      method: 'POST',
      body: JSON.stringify({
        place_id: placeId,
        title,
        description,
        session_token: sessionToken
      })
    })
  }

  // Product APIs
  async searchBlinkitProducts(query: string, locationData: LocationData): Promise<ProductSearchResponse> {
    return this.request('/products/search', {
      method: 'POST',
      body: JSON.stringify({
        query: query.trim(),
        location_data: locationData
      })
    })
  }

  async searchZeptoProducts(query: string): Promise<ProductSearchResponse> {
    return this.request('/zepto/search', {
      method: 'POST',
      body: JSON.stringify({
        query: query.trim()
      })
    })
  }

  async compareProducts(query: string, locationData?: LocationData): Promise<Record<string, unknown>> {
    return this.request('/compare/search', {
      method: 'POST',
      body: JSON.stringify({
        query: query.trim(),
        location_data: locationData
      })
    })
  }

  // Swiggy APIs
  async searchSwiggyLocations(query: string): Promise<{ success: boolean; data?: SwiggyLocationSuggestion[]; error?: string }> {
    return this.request('/location/swiggy/search', {
      method: 'POST',
      body: JSON.stringify({ query: query.trim() })
    })
  }

  async getSwiggyLocationDetails(lat: number, lng: number, placeId: string): Promise<SwiggyLocationData> {
    return this.request('/location/swiggy/details', {
      method: 'POST',
      body: JSON.stringify({ lat, lng, place_id: placeId })
    })
  }

  async searchSwiggyProducts(query: string, lat: number, lng: number): Promise<{ success: boolean; data?: Product[]; error?: string }> {
    return this.request('/products/swiggy/search', {
      method: 'POST',
      body: JSON.stringify({ query: query.trim(), lat, lng })
    })
  }

  // Health check
  async healthCheck(): Promise<Record<string, unknown>> {
    return this.request('/', { method: 'GET' })
  }
}

export const apiService = new ApiService()
export default apiService
