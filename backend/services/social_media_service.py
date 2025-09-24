import requests
import json
from typing import List, Dict, Any
from datetime import datetime
import random

class SocialMediaService:
    """Mock social media posting service"""
    
    def __init__(self):
        self.mock_apis = {
            "facebook": "https://graph.facebook.com/v18.0/me/feed",
            "twitter": "https://api.twitter.com/2/tweets",
            "instagram": "https://graph.instagram.com/v18.0/me/media",
            "linkedin": "https://api.linkedin.com/v2/ugcPosts"
        }
    
    async def post_to_platform(self, platform: str, content: str, image_path: str = None) -> Dict[str, Any]:
        """Mock posting to social media platform"""
        
        # Simulate API call delay
        import asyncio
        await asyncio.sleep(random.uniform(0.5, 2.0))
        
        # Simulate success/failure (90% success rate)
        success = random.random() > 0.1
        
        if success:
            return {
                "success": True,
                "platform": platform,
                "post_id": f"{platform}_{random.randint(1000, 9999)}",
                "message": f"Successfully posted to {platform}",
                "posted_at": datetime.now().isoformat()
            }
        else:
            return {
                "success": False,
                "platform": platform,
                "error": f"Failed to post to {platform}: Mock API error",
                "error_code": random.choice(["RATE_LIMIT", "AUTH_ERROR", "CONTENT_ERROR"])
            }
    
    async def post_to_multiple_platforms(self, platforms: List[str], content: str, image_path: str = None) -> List[Dict[str, Any]]:
        """Post to multiple platforms simultaneously"""
        import asyncio
        
        tasks = [self.post_to_platform(platform, content, image_path) for platform in platforms]
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        return results
    
    def get_platform_stats(self) -> Dict[str, Any]:
        """Get mock platform statistics"""
        return {
            "facebook": {"followers": 1250, "engagement_rate": 0.045},
            "twitter": {"followers": 890, "engagement_rate": 0.032},
            "instagram": {"followers": 2100, "engagement_rate": 0.067},
            "linkedin": {"followers": 450, "engagement_rate": 0.023}
        }
