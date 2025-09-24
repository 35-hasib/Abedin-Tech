import random
from typing import List, Dict, Any
from datetime import datetime, timedelta
import re

class AIService:
    """Mock AI service for hashtag suggestions and insights"""
    
    def __init__(self):
        self.hashtag_database = {
            "technology": ["#tech", "#innovation", "#digital", "#AI", "#software", "#coding", "#programming"],
            "business": ["#business", "#entrepreneur", "#startup", "#leadership", "#marketing", "#sales"],
            "lifestyle": ["#lifestyle", "#motivation", "#inspiration", "#success", "#goals", "#mindset"],
            "travel": ["#travel", "#adventure", "#wanderlust", "#explore", "#vacation", "#trip"],
            "food": ["#food", "#cooking", "#recipe", "#delicious", "#yummy", "#chef"],
            "fitness": ["#fitness", "#workout", "#health", "#gym", "#training", "#wellness"],
            "photography": ["#photography", "#photo", "#picture", "#camera", "#art", "#creative"]
        }
        
        self.optimal_times = {
            "facebook": ["09:00", "13:00", "15:00", "19:00"],
            "twitter": ["08:00", "12:00", "17:00", "21:00"],
            "instagram": ["11:00", "14:00", "17:00", "20:00"],
            "linkedin": ["08:00", "12:00", "17:00"]
        }
    
    def suggest_hashtags(self, content: str, count: int = 5) -> List[str]:
        """Suggest hashtags based on content"""
        content_lower = content.lower()
        suggested_hashtags = []
        
        # Analyze content for keywords
        for category, hashtags in self.hashtag_database.items():
            if any(keyword in content_lower for keyword in category.split()):
                suggested_hashtags.extend(hashtags[:2])  # Take 2 from each matching category
        
        # Add some general popular hashtags
        popular_hashtags = ["#trending", "#viral", "#fyp", "#instagood", "#photooftheday"]
        suggested_hashtags.extend(random.sample(popular_hashtags, 2))
        
        # Remove duplicates and return requested count
        unique_hashtags = list(set(suggested_hashtags))
        return random.sample(unique_hashtags, min(count, len(unique_hashtags)))
    
    def suggest_posting_time(self, platform: str) -> Dict[str, Any]:
        """Suggest optimal posting time for platform"""
        if platform not in self.optimal_times:
            return {"error": "Platform not supported"}
        
        optimal_times = self.optimal_times[platform]
        suggested_time = random.choice(optimal_times)
        
        # Generate a random date in the next 7 days
        base_date = datetime.now() + timedelta(days=random.randint(1, 7))
        hour, minute = map(int, suggested_time.split(":"))
        
        suggested_datetime = base_date.replace(hour=hour, minute=minute, second=0, microsecond=0)
        
        return {
            "platform": platform,
            "suggested_time": suggested_datetime.isoformat(),
            "reason": f"Optimal engagement time for {platform} based on audience activity",
            "confidence": random.uniform(0.7, 0.95)
        }
    
    def generate_insight(self, analytics_data: Dict[str, Any]) -> str:
        """Generate AI-powered insights based on analytics"""
        posts_published = analytics_data.get("posts_published", 0)
        posts_scheduled = analytics_data.get("posts_scheduled", 0)
        posts_failed = analytics_data.get("posts_failed", 0)
        
        insights = []
        
        # Engagement insights
        if posts_published > 0:
            success_rate = posts_published / (posts_published + posts_failed) if (posts_published + posts_failed) > 0 else 0
            if success_rate > 0.8:
                insights.append("🎉 Excellent posting success rate! Your content strategy is working well.")
            elif success_rate > 0.6:
                insights.append("📈 Good posting performance. Consider optimizing your content timing.")
            else:
                insights.append("⚠️ Consider reviewing your posting strategy. Some posts are failing to publish.")
        
        # Scheduling insights
        if posts_scheduled > 5:
            insights.append("📅 Great job staying organized with scheduled posts! Consistency is key.")
        elif posts_scheduled > 0:
            insights.append("💡 Consider scheduling more posts in advance for better content planning.")
        else:
            insights.append("🚀 Try scheduling posts in advance to maintain consistent engagement.")
        
        # Platform insights
        if posts_published > 0:
            insights.append("🌟 Your content is reaching audiences across multiple platforms effectively.")
        
        # Add some random motivational insights
        motivational_insights = [
            "💪 Keep up the great work with your social media strategy!",
            "🎯 Your content planning shows excellent organization skills.",
            "📊 Regular posting helps build stronger audience engagement.",
            "🚀 Consider experimenting with different content types to boost engagement."
        ]
        
        if not insights:
            insights.append(random.choice(motivational_insights))
        
        return " ".join(insights)
    
    def analyze_content_engagement(self, content: str) -> Dict[str, Any]:
        """Analyze content for engagement potential"""
        content_length = len(content)
        has_hashtags = bool(re.search(r'#\w+', content))
        has_mentions = bool(re.search(r'@\w+', content))
        has_questions = '?' in content
        has_emojis = bool(re.search(r'[^\w\s]', content))
        
        engagement_score = 0
        factors = []
        
        # Length analysis
        if 50 <= content_length <= 200:
            engagement_score += 20
            factors.append("optimal length")
        elif content_length < 50:
            engagement_score += 10
            factors.append("short and concise")
        else:
            engagement_score += 5
            factors.append("detailed content")
        
        # Hashtag analysis
        if has_hashtags:
            engagement_score += 15
            factors.append("includes hashtags")
        
        # Question analysis
        if has_questions:
            engagement_score += 20
            factors.append("encourages interaction")
        
        # Mention analysis
        if has_mentions:
            engagement_score += 10
            factors.append("includes mentions")
        
        # Emoji analysis
        if has_emojis:
            engagement_score += 10
            factors.append("includes emojis")
        
        return {
            "engagement_score": min(engagement_score, 100),
            "factors": factors,
            "suggestions": self._get_content_suggestions(content_length, has_hashtags, has_questions)
        }
    
    def _get_content_suggestions(self, length: int, has_hashtags: bool, has_questions: bool) -> List[str]:
        """Get content improvement suggestions"""
        suggestions = []
        
        if length < 50:
            suggestions.append("Consider adding more detail to your post")
        elif length > 300:
            suggestions.append("Try to keep posts concise for better engagement")
        
        if not has_hashtags:
            suggestions.append("Add relevant hashtags to increase discoverability")
        
        if not has_questions:
            suggestions.append("Ask a question to encourage audience interaction")
        
        return suggestions
