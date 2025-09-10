# Blinkit Scraper API

A simple Node.js API to scrape product prices from Blinkit.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   or for development:
   ```bash
   npm run dev
   ```

3. **Server will run on:** http://localhost:3000

## 📡 API Endpoints

### 1. Scrape Products
**POST** `/api/scrape`

**Body:**
```json
{
  "pincode": "560001",
  "searchTerm": "rice"
}
```

**Response:**
```json
{
  "success": true,
  "pincode": "560001",
  "searchTerm": "rice",
  "products": [
    {
      "name": "India Gate Basmati Rice",
      "price": 299,
      "weight": "1 kg",
      "available": true,
      "source": "blinkit"
    }
  ],
  "scrapedAt": "2025-09-07T10:30:00Z",
  "totalFound": 1
}
```

### 2. Get Cached Products
**GET** `/api/products/:pincode/:item`

Example: `/api/products/560001/rice`

### 3. Cache Stats
**GET** `/api/cache/stats`

### 4. Clear Cache
**DELETE** `/api/cache/clear`

### 5. Health Check
**GET** `/api/health`

## 🔧 Testing

Test with curl:
```bash
curl -X POST http://localhost:3000/api/scrape \
  -H "Content-Type: application/json" \
  -d '{"pincode": "560001", "searchTerm": "rice"}'
```

## 📝 Notes

- Results are cached for 10 minutes
- Scraping might take 10-30 seconds
- Use valid pincodes where Blinkit delivers
- Common search terms: rice, dal, oil, milk, bread

## ⚠️ Important

This is for educational purposes. Respect Blinkit's terms of service and implement rate limiting in production.
