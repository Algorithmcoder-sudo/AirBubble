#!/usr/bin/env python3
"""
Comprehensive Backend API Test Suite for Mahavir Traders
Tests all API endpoints including seeding, CRUD operations, and error handling
"""

import requests
import json
import os
from datetime import datetime
import sys

# Get backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://goldpack.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_test_header(test_name):
    print(f"\n{Colors.BLUE}{Colors.BOLD}{'='*60}{Colors.ENDC}")
    print(f"{Colors.BLUE}{Colors.BOLD}Testing: {test_name}{Colors.ENDC}")
    print(f"{Colors.BLUE}{Colors.BOLD}{'='*60}{Colors.ENDC}")

def print_success(message):
    print(f"{Colors.GREEN}✅ {message}{Colors.ENDC}")

def print_error(message):
    print(f"{Colors.RED}❌ {message}{Colors.ENDC}")

def print_warning(message):
    print(f"{Colors.YELLOW}⚠️  {message}{Colors.ENDC}")

def print_info(message):
    print(f"{Colors.BLUE}ℹ️  {message}{Colors.ENDC}")

class MahavirTradersAPITest:
    def __init__(self):
        self.base_url = API_BASE_URL
        self.session = requests.Session()
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'warnings': 0,
            'total': 0
        }
        
    def make_request(self, method, endpoint, data=None, params=None):
        """Make HTTP request with error handling"""
        url = f"{self.base_url}{endpoint}"
        try:
            if method.upper() == 'GET':
                response = self.session.get(url, params=params, timeout=60)
            elif method.upper() == 'POST':
                response = self.session.post(url, json=data, timeout=60)
            elif method.upper() == 'PUT':
                response = self.session.put(url, json=data, timeout=60)
            elif method.upper() == 'DELETE':
                response = self.session.delete(url, timeout=60)
            else:
                raise ValueError(f"Unsupported HTTP method: {method}")
                
            return response
        except requests.exceptions.Timeout:
            print_error(f"Request timeout for {method} {url}")
            return None
        except requests.exceptions.ConnectionError:
            print_error(f"Connection error for {method} {url}")
            return None
        except requests.exceptions.RequestException as e:
            print_error(f"Request failed: {str(e)}")
            return None

    def assert_response(self, response, expected_status=200, test_name=""):
        """Assert response status and return success status"""
        self.test_results['total'] += 1
        
        if response is None:
            print_error(f"{test_name}: Request failed")
            self.test_results['failed'] += 1
            return False
            
        if response.status_code == expected_status:
            print_success(f"{test_name}: Status {response.status_code} ✓")
            self.test_results['passed'] += 1
            return True
        else:
            print_error(f"{test_name}: Expected {expected_status}, got {response.status_code}")
            print_error(f"Response: {response.text}")
            self.test_results['failed'] += 1
            return False

    def test_root_endpoints(self):
        """Test basic root endpoints"""
        print_test_header("Root & Status Endpoints")
        
        # Test root endpoint
        response = self.make_request('GET', '/')
        if self.assert_response(response, 200, "GET /api/"):
            data = response.json()
            if 'message' in data and 'Mahavir Traders' in data['message']:
                print_success("Root endpoint returns correct message")
            else:
                print_warning("Root endpoint message format unexpected")
                self.test_results['warnings'] += 1

        # Test GET status checks
        response = self.make_request('GET', '/status')
        self.assert_response(response, 200, "GET /api/status")

        # Test POST status check
        status_data = {
            "client_name": "Test Client - Mahavir Traders API Test"
        }
        response = self.make_request('POST', '/status', data=status_data)
        if self.assert_response(response, 200, "POST /api/status"):
            data = response.json()
            if 'id' in data and 'client_name' in data:
                print_success("Status check created successfully")
            else:
                print_warning("Status check response format unexpected")

    def test_company_endpoints(self):
        """Test company information endpoints"""
        print_test_header("Company Endpoints")
        
        # Test GET company info (should create default if none exists)
        response = self.make_request('GET', '/company/info')
        if self.assert_response(response, 200, "GET /api/company/info"):
            data = response.json()
            required_fields = ['id', 'name', 'tagline', 'description', 'established_year']
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields:
                print_success("Company info has all required fields")
                if data['name'] == 'Mahavir Traders':
                    print_success("Default company data seeded correctly")
                
                # Test PUT company info update
                update_data = {
                    "tagline": "Premium Packaging Solutions - Updated via API Test",
                    "description": "Updated description for testing purposes"
                }
                
                put_response = self.make_request('PUT', '/company/info', data=update_data)
                if self.assert_response(put_response, 200, "PUT /api/company/info"):
                    updated_data = put_response.json()
                    if updated_data['tagline'] == update_data['tagline']:
                        print_success("Company info updated successfully")
                    else:
                        print_error("Company info update failed - data not updated")
                        
            else:
                print_error(f"Company info missing fields: {missing_fields}")

    def test_product_category_endpoints(self):
        """Test product category endpoints"""
        print_test_header("Product Category Endpoints")
        
        # Test GET categories (should seed default data if empty)
        response = self.make_request('GET', '/products/categories')
        if self.assert_response(response, 200, "GET /api/products/categories"):
            categories = response.json()
            if isinstance(categories, list) and len(categories) > 0:
                print_success(f"Retrieved {len(categories)} product categories")
                
                # Verify default categories are seeded
                category_types = [cat.get('type') for cat in categories]
                expected_types = ['air-bubble', 'stretch', 'corrugated']
                
                if all(cat_type in category_types for cat_type in expected_types):
                    print_success("Default categories seeded correctly")
                else:
                    print_warning("Some default categories missing")
                
                # Test GET single category
                first_category = categories[0]
                category_id = first_category['id']
                
                single_response = self.make_request('GET', f'/products/categories/{category_id}')
                if self.assert_response(single_response, 200, f"GET /api/products/categories/{category_id}"):
                    single_data = single_response.json()
                    if single_data['id'] == category_id:
                        print_success("Single category retrieved correctly")
                    else:
                        print_error("Single category ID mismatch")
                        
            else:
                print_error("No categories returned or invalid format")

        # Test POST new category
        new_category_data = {
            "name": "Test Packaging Materials",
            "type": "test-category",
            "description": "Test category created via API testing",
            "product_count": 5,
            "background_image": "/images/test-bg.jpg",
            "thumbnail_url": "/images/test-thumb.jpg",
            "features": ["Test Feature 1", "Test Feature 2", "Durable"],
            "specifications": {
                "material": "Test Material",
                "thickness": "Test Thickness",
                "applications": "Testing purposes"
            },
            "display_order": 99,
            "is_active": True
        }
        
        post_response = self.make_request('POST', '/products/categories', data=new_category_data)
        if self.assert_response(post_response, 200, "POST /api/products/categories"):
            created_data = post_response.json()
            if created_data['name'] == new_category_data['name']:
                print_success("New category created successfully")
            else:
                print_error("Category creation failed - data mismatch")

    def test_interactive_elements_endpoints(self):
        """Test interactive elements endpoints"""
        print_test_header("Interactive Elements Endpoints")
        
        # Test bubble wrap config
        response = self.make_request('GET', '/interactive/bubble-wrap')
        if self.assert_response(response, 200, "GET /api/interactive/bubble-wrap"):
            data = response.json()
            expected_fields = ['bubbleCount', 'rows', 'cols', 'revealContent']
            if all(field in data for field in expected_fields):
                print_success("Bubble wrap config has all expected fields")
                if isinstance(data['revealContent'], list) and len(data['revealContent']) > 0:
                    print_success(f"Bubble wrap has {len(data['revealContent'])} reveal items")
            else:
                print_warning("Bubble wrap config missing some fields")

        # Test stretch film config
        response = self.make_request('GET', '/interactive/stretch-film')
        if self.assert_response(response, 200, "GET /api/interactive/stretch-film"):
            data = response.json()
            expected_fields = ['maxStretch', 'transparency', 'clingStrength', 'revealSpecs']
            if all(field in data for field in expected_fields):
                print_success("Stretch film config has all expected fields")
            else:
                print_warning("Stretch film config missing some fields")

        # Test corrugated box config
        response = self.make_request('GET', '/interactive/corrugated-box')
        if self.assert_response(response, 200, "GET /api/interactive/corrugated-box"):
            data = response.json()
            expected_fields = ['openingStages', 'contents', 'specifications']
            if all(field in data for field in expected_fields):
                print_success("Corrugated box config has all expected fields")
                if isinstance(data['contents'], list) and len(data['contents']) > 0:
                    print_success(f"Corrugated box has {len(data['contents'])} content items")
            else:
                print_warning("Corrugated box config missing some fields")

    def test_testimonials_endpoints(self):
        """Test testimonials endpoints"""
        print_test_header("Testimonials Endpoints")
        
        # Test GET testimonials (should seed default data if empty)
        response = self.make_request('GET', '/testimonials')
        if self.assert_response(response, 200, "GET /api/testimonials"):
            data = response.json()
            if 'testimonials' in data and 'pagination' in data:
                testimonials = data['testimonials']
                pagination = data['pagination']
                
                print_success(f"Retrieved {len(testimonials)} testimonials")
                print_success(f"Pagination: page {pagination['page']}, total {pagination['total']}")
                
                if len(testimonials) > 0:
                    # Verify testimonial structure
                    first_testimonial = testimonials[0]
                    required_fields = ['id', 'name', 'company', 'rating', 'review']
                    if all(field in first_testimonial for field in required_fields):
                        print_success("Testimonial structure is correct")
                    else:
                        print_warning("Testimonial missing some fields")
                        
            else:
                print_error("Testimonials response format incorrect")

        # Test GET featured testimonials
        response = self.make_request('GET', '/testimonials', params={'featured': 'true'})
        if self.assert_response(response, 200, "GET /api/testimonials?featured=true"):
            data = response.json()
            if 'testimonials' in data:
                featured_testimonials = data['testimonials']
                print_success(f"Retrieved {len(featured_testimonials)} featured testimonials")
                
                # Verify all are featured
                if all(t.get('featured', False) for t in featured_testimonials):
                    print_success("All returned testimonials are featured")
                else:
                    print_warning("Some non-featured testimonials returned")

        # Test POST new testimonial
        testimonial_data = {
            "name": "Arjun Mehta",
            "company": "Mehta Enterprises",
            "rating": 5,
            "review": "Excellent packaging solutions! The quality exceeded our expectations. Highly recommended for premium packaging needs.",
            "email": "arjun@mehtaenterprises.com"
        }
        
        post_response = self.make_request('POST', '/testimonials', data=testimonial_data)
        if self.assert_response(post_response, 200, "POST /api/testimonials"):
            response_data = post_response.json()
            if response_data.get('success') and 'testimonial_id' in response_data.get('data', {}):
                print_success("New testimonial created successfully")
            else:
                print_error("Testimonial creation response format incorrect")

    def test_contact_endpoints(self):
        """Test contact endpoints"""
        print_test_header("Contact Endpoints")
        
        # Test GET contact info (should create default if none exists)
        response = self.make_request('GET', '/contact/info')
        if self.assert_response(response, 200, "GET /api/contact/info"):
            data = response.json()
            required_fields = ['id', 'phone', 'email', 'address', 'business_hours']
            missing_fields = [field for field in required_fields if field not in data]
            
            if not missing_fields:
                print_success("Contact info has all required fields")
                if 'mahavirtraders.com' in data.get('email', ''):
                    print_success("Default contact data seeded correctly")
            else:
                print_error(f"Contact info missing fields: {missing_fields}")

        # Test POST inquiry
        inquiry_data = {
            "name": "Vikram Singh",
            "email": "vikram@testcompany.com",
            "phone": "+91 98765 43210",
            "subject": "Bulk Order Inquiry - API Test",
            "message": "We are interested in bulk packaging materials for our electronics business. Please provide quotation for air bubble rolls and corrugated boxes.",
            "product_category": "air-bubble",
            "source": "website"
        }
        
        inquiry_response = self.make_request('POST', '/contact/inquiry', data=inquiry_data)
        if self.assert_response(inquiry_response, 200, "POST /api/contact/inquiry"):
            response_data = inquiry_response.json()
            if response_data.get('success') and 'inquiry_id' in response_data.get('data', {}):
                print_success("Inquiry submitted successfully")
            else:
                print_error("Inquiry submission response format incorrect")

        # Test POST newsletter subscription
        newsletter_data = {
            "email": "newsletter.test@example.com"
        }
        
        newsletter_response = self.make_request('POST', '/contact/newsletter', data=newsletter_data)
        if self.assert_response(newsletter_response, 200, "POST /api/contact/newsletter"):
            response_data = newsletter_response.json()
            if response_data.get('success') and 'subscription_id' in response_data.get('data', {}):
                print_success("Newsletter subscription successful")
                
                # Test duplicate subscription
                duplicate_response = self.make_request('POST', '/contact/newsletter', data=newsletter_data)
                if self.assert_response(duplicate_response, 200, "POST /api/contact/newsletter (duplicate)"):
                    duplicate_data = duplicate_response.json()
                    if 'already subscribed' in duplicate_data.get('message', '').lower():
                        print_success("Duplicate subscription handled correctly")
                    else:
                        print_warning("Duplicate subscription not detected")
            else:
                print_error("Newsletter subscription response format incorrect")

    def test_error_handling(self):
        """Test error handling for invalid requests"""
        print_test_header("Error Handling Tests")
        
        # Test invalid category ID
        response = self.make_request('GET', '/products/categories/invalid-id')
        self.test_results['total'] += 1
        if response and response.status_code == 404:
            print_success("Invalid category ID returns 404")
            self.test_results['passed'] += 1
        else:
            print_error(f"Invalid category ID returned {response.status_code if response else 'None'}, expected 404")
            self.test_results['failed'] += 1

        # Test invalid testimonial data (missing required fields)
        invalid_testimonial = {
            "name": "Test User"
            # Missing required fields: company, rating, review
        }
        
        response = self.make_request('POST', '/testimonials', data=invalid_testimonial)
        self.test_results['total'] += 1
        if response and response.status_code in [400, 422]:
            print_success("Invalid testimonial data returns appropriate error (422)")
            self.test_results['passed'] += 1
        else:
            print_error(f"Invalid testimonial data returned {response.status_code if response else 'None'}, expected 400/422")
            self.test_results['failed'] += 1

    def run_all_tests(self):
        """Run all test suites"""
        print(f"{Colors.BOLD}{Colors.BLUE}")
        print("=" * 80)
        print("MAHAVIR TRADERS API COMPREHENSIVE TEST SUITE")
        print("=" * 80)
        print(f"{Colors.ENDC}")
        
        print_info(f"Testing API at: {self.base_url}")
        print_info(f"Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        
        try:
            # Run all test suites
            self.test_root_endpoints()
            self.test_company_endpoints()
            self.test_product_category_endpoints()
            self.test_interactive_elements_endpoints()
            self.test_testimonials_endpoints()
            self.test_contact_endpoints()
            self.test_error_handling()
            
        except Exception as e:
            print_error(f"Test suite failed with exception: {str(e)}")
            self.test_results['failed'] += 1
            
        # Print final results
        self.print_test_summary()

    def print_test_summary(self):
        """Print comprehensive test results summary"""
        print(f"\n{Colors.BOLD}{Colors.BLUE}")
        print("=" * 80)
        print("TEST RESULTS SUMMARY")
        print("=" * 80)
        print(f"{Colors.ENDC}")
        
        total = self.test_results['total']
        passed = self.test_results['passed']
        failed = self.test_results['failed']
        warnings = self.test_results['warnings']
        
        print(f"{Colors.GREEN}✅ Passed: {passed}/{total}{Colors.ENDC}")
        print(f"{Colors.RED}❌ Failed: {failed}/{total}{Colors.ENDC}")
        print(f"{Colors.YELLOW}⚠️  Warnings: {warnings}{Colors.ENDC}")
        
        success_rate = (passed / total * 100) if total > 0 else 0
        print(f"\n{Colors.BOLD}Success Rate: {success_rate:.1f}%{Colors.ENDC}")
        
        if failed == 0:
            print(f"\n{Colors.GREEN}{Colors.BOLD}🎉 ALL CRITICAL TESTS PASSED! 🎉{Colors.ENDC}")
            print(f"{Colors.GREEN}The Mahavir Traders API is working correctly.{Colors.ENDC}")
        else:
            print(f"\n{Colors.RED}{Colors.BOLD}⚠️  SOME TESTS FAILED{Colors.ENDC}")
            print(f"{Colors.RED}Please review the failed tests above.{Colors.ENDC}")
            
        print(f"\n{Colors.BLUE}Test completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}{Colors.ENDC}")

if __name__ == "__main__":
    print("Starting Mahavir Traders API Test Suite...")
    
    # Initialize and run tests
    test_suite = MahavirTradersAPITest()
    test_suite.run_all_tests()
    
    # Exit with appropriate code
    if test_suite.test_results['failed'] > 0:
        sys.exit(1)
    else:
        sys.exit(0)