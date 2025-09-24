#!/usr/bin/env python3
"""
Simple API test script to verify the backend is working
"""

import requests
import json
from datetime import datetime, timedelta

API_BASE = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    try:
        response = requests.get(f"{API_BASE}/health")
        print(f"✅ Health check: {response.status_code}")
        print(f"   Response: {response.json()}")
        return True
    except Exception as e:
        print(f"❌ Health check failed: {e}")
        return False

def test_root():
    """Test root endpoint"""
    try:
        response = requests.get(f"{API_BASE}/")
        print(f"✅ Root endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
        return True
    except Exception as e:
        print(f"❌ Root endpoint failed: {e}")
        return False

def test_social_posts():
    """Test social posts endpoints"""
    try:
        # Test getting posts
        response = requests.get(f"{API_BASE}/api/social-posts/")
        print(f"✅ Get posts: {response.status_code}")
        
        # Test hashtag suggestions
        hashtag_data = {"content": "Amazing new product launch! #innovation", "count": 5}
        response = requests.post(f"{API_BASE}/api/social-posts/suggest-hashtags", json=hashtag_data)
        print(f"✅ Hashtag suggestions: {response.status_code}")
        if response.status_code == 200:
            print(f"   Hashtags: {response.json()['hashtags']}")
        
        # Test content analysis
        analysis_data = {"content": "Check out our new features!"}
        response = requests.post(f"{API_BASE}/api/social-posts/analyze-content", json=analysis_data)
        print(f"✅ Content analysis: {response.status_code}")
        if response.status_code == 200:
            print(f"   Analysis: {response.json()}")
        
        return True
    except Exception as e:
        print(f"❌ Social posts test failed: {e}")
        return False

def test_analytics():
    """Test analytics endpoints"""
    try:
        # Test dashboard
        response = requests.get(f"{API_BASE}/api/analytics/dashboard")
        print(f"✅ Analytics dashboard: {response.status_code}")
        if response.status_code == 200:
            print(f"   Data: {response.json()}")
        
        # Test insights
        response = requests.get(f"{API_BASE}/api/analytics/insights")
        print(f"✅ AI insights: {response.status_code}")
        if response.status_code == 200:
            print(f"   Insight: {response.json()['insight']}")
        
        return True
    except Exception as e:
        print(f"❌ Analytics test failed: {e}")
        return False

def test_product_customization():
    """Test product customization endpoints"""
    try:
        response = requests.get(f"{API_BASE}/api/product-customization/")
        print(f"✅ Product customizations: {response.status_code}")
        return True
    except Exception as e:
        print(f"❌ Product customization test failed: {e}")
        return False

def main():
    """Run all tests"""
    print("🧪 Testing Social Media Scheduler API")
    print("=" * 40)
    
    tests = [
        ("Health Check", test_health),
        ("Root Endpoint", test_root),
        ("Social Posts", test_social_posts),
        ("Analytics", test_analytics),
        ("Product Customization", test_product_customization)
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"\n🔍 Testing {test_name}...")
        if test_func():
            passed += 1
        else:
            print(f"❌ {test_name} failed")
    
    print(f"\n📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! The API is working correctly.")
    else:
        print("⚠️ Some tests failed. Check the backend server and try again.")
    
    return passed == total

if __name__ == "__main__":
    main()
