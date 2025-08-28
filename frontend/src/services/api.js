import axios from 'axios';

const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

// Create axios instance with default configuration
const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

class ApiService {
  // =================== COMPANY METHODS ===================
  static async getCompanyInfo() {
    try {
      const response = await apiClient.get('/company/info');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch company info:', error);
      // Fallback to mock data
      return {
        name: "Mahavir Traders",
        tagline: "Premium Packaging Redefined",
        description: "Where luxury meets functionality. Experience the finest packaging solutions crafted with precision and designed for excellence.",
        establishedYear: "2010"
      };
    }
  }

  static async updateCompanyInfo(data) {
    try {
      const response = await apiClient.put('/company/info', data);
      return response.data;
    } catch (error) {
      throw new Error('Failed to update company info: ' + error.message);
    }
  }

  // =================== PRODUCT CATEGORY METHODS ===================
  static async getProductCategories() {
    try {
      const response = await apiClient.get('/products/categories');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch product categories:', error);
      // Fallback to mock data
      return [
        {
          id: 1,
          name: "Air Bubble Rolls",
          type: "air-bubble",
          description: "Premium protection with crystal clarity and superior cushioning for delicate items.",
          productCount: 8,
          backgroundImage: "https://images.unsplash.com/photo-1589322448752-5c05f2e9ca21?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxidWJibGUlMjB3cmFwfGVufDB8fHx8MTc1NjQwNTA4NXww&ixlib=rb-4.1.0&q=85",
          thumbnailUrl: "https://images.unsplash.com/photo-1629076087430-5cb6dd40b447?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxidWJibGUlMjB3cmFwfGVufDB8fHx8MTc1NjQwNTA4NXww&ixlib=rb-4.1.0&q=85",
          features: ["Anti-static protection", "Multiple bubble sizes", "Crystal clear visibility", "Superior cushioning"],
          specifications: {
            material: "Premium LDPE",
            bubbleSize: "10mm - 25mm",
            thickness: "150 microns",
            width: "1000mm - 1500mm"
          }
        },
        {
          id: 2,
          name: "Stretch Films",
          type: "stretch",
          description: "Industrial-grade stretch films offering exceptional cling and tensile strength.",
          productCount: 6,
          backgroundImage: "https://images.unsplash.com/photo-1704118549314-087de0c1c908?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBwYWNrYWdpbmd8ZW58MHx8fHwxNzU2NDA1MDc2fDA&ixlib=rb-4.1.0&q=85",
          thumbnailUrl: "https://images.unsplash.com/photo-1659167221626-d327b9760e99?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHw0fHxidWJibGUlMjB3cmFwfGVufDB8fHx8MTc1NjQwNTA4NXww&ixlib=rb-4.1.0&q=85",
          features: ["High tensile strength", "Superior cling", "Machine grade quality", "Tear resistant"],
          specifications: {
            material: "Premium LLDPE",
            thickness: "15-25 microns",
            stretch: "Up to 300%",
            width: "450mm - 500mm"
          }
        },
        {
          id: 3,
          name: "Corrugated Solutions",
          type: "corrugated",
          description: "Premium corrugated packaging solutions for maximum protection and durability.",
          productCount: 10,
          backgroundImage: "https://images.unsplash.com/photo-1704118548809-c2b50386cd7f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBwYWNrYWdpbmd8ZW58MHx8fHwxNzU2NDA1MDc2fDA&ixlib=rb-4.1.0&q=85",
          thumbnailUrl: "https://images.unsplash.com/photo-1709090844277-f737b3d6ffcf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwYWNrYWdpbmd8ZW58MHx8fHwxNzU2NDA1MDc2fDA&ixlib=rb-4.1.0&q=85",
          features: ["Single & double wall", "Custom sizes", "Eco-friendly", "High compression strength"],
          specifications: {
            material: "Virgin kraft paper",
            wallType: "Single/Double",
            ectStrength: "32-44 ECT",
            sizes: "Custom dimensions"
          }
        }
      ];
    }
  }

  static async getProductCategory(categoryId) {
    try {
      const response = await apiClient.get(`/products/categories/${categoryId}`);
      return response.data;
    } catch (error) {
      throw new Error('Failed to fetch product category: ' + error.message);
    }
  }

  static async createProductCategory(data) {
    try {
      const response = await apiClient.post('/products/categories', data);
      return response.data;
    } catch (error) {
      throw new Error('Failed to create product category: ' + error.message);
    }
  }

  // =================== INTERACTIVE ELEMENTS METHODS ===================
  static async getBubbleWrapConfig() {
    try {
      const response = await apiClient.get('/interactive/bubble-wrap');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch bubble wrap config:', error);
      // Fallback to mock data
      return {
        bubbleCount: 40,
        rows: 5,
        cols: 8,
        revealContent: [
          "Premium Protection", "Crystal Clear", "Anti-Static", "Lightweight",
          "Recyclable", "Moisture Resistant", "Flexible", "Cost Effective",
          "Multi-Layer", "Tear Resistant", "UV Stable", "Food Grade",
          "Cushioning", "Shock Absorbing", "Temperature Stable", "Chemical Resistant",
          "Puncture Resistant", "Stretch Resistant", "Long Lasting", "Versatile",
          "Easy to Use", "Space Efficient", "Eco-Friendly", "Reliable",
          "High Quality", "Durable", "Safe", "Tested",
          "Certified", "Premium Grade", "Professional", "Industrial",
          "Commercial", "Retail Ready", "Export Quality", "Made in India",
          "ISO Certified", "Quality Assured", "Trusted", "Excellence"
        ]
      };
    }
  }

  static async getStretchFilmConfig() {
    try {
      const response = await apiClient.get('/interactive/stretch-film');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch stretch film config:', error);
      // Fallback to mock data
      return {
        maxStretch: 300,
        transparency: 95,
        clingStrength: "High",
        revealSpecs: {
          thickness: "15-25 microns",
          material: "Premium LLDPE",
          stretch: "Up to 300%",
          cling: "Superior adhesion"
        }
      };
    }
  }

  static async getCorrugatedBoxConfig() {
    try {
      const response = await apiClient.get('/interactive/corrugated-box');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch corrugated box config:', error);
      // Fallback to mock data
      return {
        openingStages: ["lid_lift", "contents_reveal", "specs_display"],
        contents: [
          { name: "Air Bubble Rolls", color: "blue" },
          { name: "Stretch Films", color: "green" },
          { name: "Tapes & Adhesives", color: "red" }
        ],
        specifications: [
          { name: "Single Wall", description: "3mm thickness, lightweight yet strong" },
          { name: "Double Wall", description: "6mm thickness, maximum protection" },
          { name: "Triple Wall", description: "15mm thickness, heavy-duty applications" }
        ]
      };
    }
  }

  // =================== TESTIMONIALS METHODS ===================
  static async getTestimonials(params = {}) {
    try {
      const { limit = 10, page = 1, featured } = params;
      const queryParams = new URLSearchParams({
        limit: limit.toString(),
        page: page.toString()
      });
      
      if (featured !== undefined) {
        queryParams.append('featured', featured.toString());
      }
      
      const response = await apiClient.get(`/testimonials?${queryParams}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch testimonials:', error);
      // Fallback to mock data
      return {
        testimonials: [
          {
            id: "1",
            name: "Rajesh Kumar",
            company: "Express Logistics Pvt Ltd",
            rating: 5,
            review: "Exceptional quality packaging materials. The air bubble rolls provide superior protection for our delicate electronics shipments."
          },
          {
            id: "2",
            name: "Priya Sharma",
            company: "E-commerce Excellence",
            rating: 5,
            review: "Mahavir Traders has transformed our packaging standards. Their stretch films are incredibly reliable and cost-effective."
          },
          {
            id: "3",
            name: "Amit Patel",
            company: "Industrial Solutions Inc",
            rating: 5,
            review: "Professional service and premium quality products. The corrugated boxes exceed our expectations every time."
          }
        ],
        pagination: {
          page: 1,
          limit: 10,
          total: 3,
          totalPages: 1
        }
      };
    }
  }

  static async submitTestimonial(data) {
    try {
      const response = await apiClient.post('/testimonials', data);
      return response.data;
    } catch (error) {
      throw new Error('Failed to submit testimonial: ' + error.message);
    }
  }

  // =================== CONTACT METHODS ===================
  static async getContactInfo() {
    try {
      const response = await apiClient.get('/contact/info');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch contact info:', error);
      // Fallback to mock data
      return {
        phone: "+91 98765 43210",
        email: "info@mahavirtraders.com",
        address: "Industrial Estate, Packaging Hub, Mumbai - 400001",
        businessHours: "Mon-Sat: 9:00 AM - 6:00 PM",
        socialLinks: {
          facebook: "https://facebook.com/mahavirtraders",
          twitter: "https://twitter.com/mahavirtraders",
          instagram: "https://instagram.com/mahavirtraders",
          linkedin: "https://linkedin.com/company/mahavirtraders"
        }
      };
    }
  }

  static async submitInquiry(data) {
    try {
      const response = await apiClient.post('/contact/inquiry', data);
      return response.data;
    } catch (error) {
      throw new Error('Failed to submit inquiry: ' + error.message);
    }
  }

  static async subscribeNewsletter(email) {
    try {
      const response = await apiClient.post('/contact/newsletter', { email });
      return response.data;
    } catch (error) {
      throw new Error('Failed to subscribe to newsletter: ' + error.message);
    }
  }
}

export default ApiService;