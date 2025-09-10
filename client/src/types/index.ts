// Shared TypeScript interfaces for the entire application

export interface LocationSuggestion {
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

// Swiggy-specific location interfaces
export interface SwiggyLocationSuggestion {
  id: string
  address_line_1: string
  address_line_2: string
  landmark: string
  area: string
  city: string
  pincode: string
  lat: number
  lng: number
  annotation: string
  place_id: string
  place_type: string
}

export interface SwiggyLocationData {
  success: boolean
  data: {
    id: string
    name: string
    area: string
    city_name: string
    lat: number
    lng: number
    complete_address: string
    place_id: string
  }
}

export interface LocationData {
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

export interface Product {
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
  source?: string // 'Blinkit' | 'Zepto' | etc.
  merchant_id?: string | number
  group_id?: string | number
  platform?: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface LocationSearchResponse {
  success: boolean
  suggestions: LocationSuggestion[]
  sessionToken: string
}

export interface ProductSearchResponse {
  success: boolean
  products: Product[]
  query: string
  location?: string
  totalFound: number
}

export interface Platform {
  name: string
  color: string
  route: string
  icon: string
}

export interface ComparisonData {
  success: boolean
  query: string
  timestamp: string
  platforms: {
    blinkit: {
      success: boolean
      products: Product[]
      error?: string
    }
    zepto: {
      success: boolean
      products: Product[]
      error?: string
    }
    swiggy: {
      success: boolean
      products: Product[]
      error?: string
    }
  }
  summary: {
    totalBlinkit: number
    totalZepto: number
    totalSwiggy: number
    allSuccessful: boolean
  }
}
