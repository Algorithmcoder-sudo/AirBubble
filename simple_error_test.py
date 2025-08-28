#!/usr/bin/env python3
import requests

def test_error_handling():
    base_url = "https://goldpack.preview.emergentagent.com/api"
    
    print("Testing error handling...")
    
    # Test 1: Invalid category ID
    try:
        response = requests.get(f"{base_url}/products/categories/invalid-id", timeout=30)
        print(f"✅ Invalid category ID: Status {response.status_code} (Expected 404)")
        assert response.status_code == 404
    except Exception as e:
        print(f"❌ Error testing invalid category: {e}")
        return False
    
    # Test 2: Invalid testimonial data
    try:
        response = requests.post(f"{base_url}/testimonials", 
                               json={"name": "Test"}, timeout=30)
        print(f"✅ Invalid testimonial: Status {response.status_code} (Expected 422)")
        assert response.status_code == 422
    except Exception as e:
        print(f"❌ Error testing invalid testimonial: {e}")
        return False
    
    print("✅ All error handling tests passed!")
    return True

if __name__ == "__main__":
    test_error_handling()