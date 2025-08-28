# Backend Development Contracts - Mahavir Traders Luxury Website

## Overview
This document defines the API contracts, data models, and integration strategy to replace mock data with real backend functionality for the Mahavir Traders premium packaging website.

## Current Mock Data Analysis
**File:** `/frontend/src/data/mockData.js`

### Mock Data Components to Replace:
1. **Company Information** (`companyInfo`)
2. **Product Categories** (`productCategories`) - 3 main categories with specifications
3. **Interactive Elements Data** (`interactiveElements`)
4. **Navigation Data** (`navigationData`)
5. **Testimonials** (`testimonials`)
6. **Contact Information** (`contactInfo`)

---

## API Contracts

### Base Configuration
- **Base URL:** `${REACT_APP_BACKEND_URL}/api`
- **Authentication:** None (public facing website)
- **Response Format:** JSON
- **Error Handling:** Consistent error structure

### 1. Company Information API
```typescript
GET /api/company/info
Response: {
  id: string,
  name: string,
  tagline: string,
  description: string,
  establishedYear: string,
  logo?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. Product Categories API
```typescript
GET /api/products/categories
Response: Array<{
  id: string,
  name: string,
  type: 'air-bubble' | 'stretch' | 'corrugated' | 'cello-tape' | 'paper-bags',
  description: string,
  productCount: number,
  backgroundImage: string,
  thumbnailUrl: string,
  features: string[],
  specifications: {
    material: string,
    [key: string]: any
  },
  createdAt: Date,
  updatedAt: Date
}>

GET /api/products/categories/:categoryId
Response: Single category object with additional details

POST /api/products/categories (Admin only - future)
Body: Category creation data
```

### 3. Interactive Elements API
```typescript
GET /api/interactive/bubble-wrap
Response: {
  bubbleCount: number,
  rows: number,
  cols: number,
  revealContent: string[]
}

GET /api/interactive/stretch-film
Response: {
  maxStretch: number,
  transparency: number,
  clingStrength: string,
  revealSpecs: object
}

GET /api/interactive/corrugated-box
Response: {
  openingStages: string[],
  contents: Array<{name: string, color: string}>,
  specifications: Array<{name: string, description: string}>
}
```

### 4. Testimonials API
```typescript
GET /api/testimonials
Query Parameters:
  - limit?: number (default: 10)
  - page?: number (default: 1)
  - featured?: boolean

Response: {
  testimonials: Array<{
    id: string,
    name: string,
    company: string,
    rating: number (1-5),
    review: string,
    featured: boolean,
    createdAt: Date,
    updatedAt: Date
  }>,
  pagination: {
    page: number,
    limit: number,
    total: number,
    totalPages: number
  }
}

POST /api/testimonials
Body: {
  name: string,
  company: string,
  rating: number,
  review: string,
  email?: string
}
```

### 5. Contact & Inquiry API
```typescript
GET /api/contact/info
Response: {
  phone: string,
  email: string,
  address: string,
  businessHours: string,
  socialLinks?: {
    facebook?: string,
    twitter?: string,
    instagram?: string,
    linkedin?: string
  }
}

POST /api/contact/inquiry
Body: {
  name: string,
  email: string,
  phone?: string,
  subject: string,
  message: string,
  productCategory?: string,
  source: 'website' | 'quote_request' | 'newsletter'
}
Response: {
  success: boolean,
  message: string,
  inquiryId: string
}

POST /api/contact/newsletter
Body: {
  email: string
}
```

---

## Database Models

### 1. Company Model
```typescript
interface Company {
  _id: ObjectId,
  name: string,
  tagline: string,
  description: string,
  establishedYear: string,
  logo?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. ProductCategory Model
```typescript
interface ProductCategory {
  _id: ObjectId,
  name: string,
  type: string,
  description: string,
  productCount: number,
  backgroundImage: string,
  thumbnailUrl: string,
  features: string[],
  specifications: object,
  displayOrder: number,
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 3. InteractiveElement Model
```typescript
interface InteractiveElement {
  _id: ObjectId,
  type: 'bubble-wrap' | 'stretch-film' | 'corrugated-box',
  config: object, // Flexible schema for different interactive types
  isActive: boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### 4. Testimonial Model
```typescript
interface Testimonial {
  _id: ObjectId,
  name: string,
  company: string,
  rating: number,
  review: string,
  featured: boolean,
  isApproved: boolean,
  email?: string,
  createdAt: Date,
  updatedAt: Date
}
```

### 5. Contact Model
```typescript
interface ContactInfo {
  _id: ObjectId,
  phone: string,
  email: string,
  address: string,
  businessHours: string,
  socialLinks: object,
  updatedAt: Date
}
```

### 6. Inquiry Model
```typescript
interface Inquiry {
  _id: ObjectId,
  name: string,
  email: string,
  phone?: string,
  subject: string,
  message: string,
  productCategory?: string,
  source: string,
  status: 'new' | 'contacted' | 'resolved',
  createdAt: Date,
  updatedAt: Date
}
```

---

## Frontend Integration Strategy

### 1. API Service Layer
Create `/frontend/src/services/api.js`:
```typescript
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

class ApiService {
  // Company methods
  static getCompanyInfo()
  
  // Product methods
  static getProductCategories()
  static getProductCategory(id)
  
  // Interactive elements
  static getBubbleWrapConfig()
  static getStretchFilmConfig()
  static getCorrugatedBoxConfig()
  
  // Testimonials
  static getTestimonials(params)
  static submitTestimonial(data)
  
  // Contact
  static getContactInfo()
  static submitInquiry(data)
  static subscribeNewsletter(email)
}
```

### 2. Data Hooks
Create custom hooks to replace mock data:
```typescript
// /frontend/src/hooks/useCompanyData.js
export const useCompanyData = () => {
  // Replace companyInfo from mockData
}

// /frontend/src/hooks/useProductCategories.js
export const useProductCategories = () => {
  // Replace productCategories from mockData
}

// /frontend/src/hooks/useTestimonials.js
export const useTestimonials = () => {
  // Replace testimonials from mockData
}
```

### 3. Component Updates Required
- **LuxuryHero.jsx**: Replace `companyInfo` and `productCategories` with API data
- **InteractiveShowcase.jsx**: Replace `interactiveElements` with API data
- **ProductCategories.jsx**: Replace `productCategories` with API data
- **Testimonials.jsx**: Replace `testimonials` with API data
- **Footer.jsx**: Replace `contactInfo` with API data
- **LuxuryNavigation.jsx**: Replace `navigationData` with API data

---

## Implementation Phases

### Phase 1: Basic CRUD Operations
1. Set up MongoDB models
2. Create basic API endpoints
3. Seed database with current mock data
4. Test all endpoints

### Phase 2: Frontend Integration
1. Create API service layer
2. Implement data hooks
3. Update components to use real data
4. Test frontend integration

### Phase 3: Advanced Features
1. Admin panel for content management
2. Contact form email notifications
3. Analytics tracking
4. Performance optimizations

---

## Error Handling Strategy

### API Error Responses
```typescript
{
  success: false,
  error: {
    code: string,
    message: string,
    details?: any
  }
}
```

### Frontend Error Handling
- Graceful fallbacks to mock data if API fails
- User-friendly error messages
- Retry mechanisms for failed requests
- Loading states during API calls

---

## Testing Requirements

### Backend Testing
- Unit tests for all API endpoints
- Integration tests for database operations
- Performance tests for response times

### Frontend Testing
- Component tests with mocked API
- Integration tests with real API
- E2E tests for user workflows

---

## Security Considerations
- Input validation on all endpoints
- Rate limiting for contact forms
- CORS configuration
- Environment variable protection
- Data sanitization

---

## Performance Requirements
- API response times < 200ms
- Database query optimization
- Image optimization for products
- Caching strategies for static content
- CDN integration for assets

This contracts file ensures seamless integration between frontend and backend while maintaining the luxury user experience.