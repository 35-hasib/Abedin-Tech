from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from models.database import get_db
from models.schemas import ScheduledPost
from models.pydantic_models import AnalyticsData, AIInsight
from services.ai_service import AIService
from datetime import datetime, timedelta
from typing import Dict, Any
import random

router = APIRouter(prefix="/api/analytics", tags=["analytics"])
ai_service = AIService()

@router.get("/dashboard", response_model=AnalyticsData)
async def get_analytics_dashboard(db: Session = Depends(get_db)):
    """Get analytics dashboard data"""
    try:
        # Get post statistics
        total_posts = db.query(ScheduledPost).count()
        published_posts = db.query(ScheduledPost).filter(ScheduledPost.status == "published").count()
        scheduled_posts = db.query(ScheduledPost).filter(ScheduledPost.status == "scheduled").count()
        failed_posts = db.query(ScheduledPost).filter(ScheduledPost.status == "failed").count()
        
        return AnalyticsData(
            posts_published=published_posts,
            posts_scheduled=scheduled_posts,
            posts_failed=failed_posts,
            total_posts=total_posts
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching analytics: {str(e)}")

@router.get("/insights", response_model=AIInsight)
async def get_ai_insights(db: Session = Depends(get_db)):
    """Get AI-generated insights"""
    try:
        # Get analytics data for insights
        analytics_data = {
            "posts_published": db.query(ScheduledPost).filter(ScheduledPost.status == "published").count(),
            "posts_scheduled": db.query(ScheduledPost).filter(ScheduledPost.status == "scheduled").count(),
            "posts_failed": db.query(ScheduledPost).filter(ScheduledPost.status == "failed").count()
        }
        
        # Generate AI insight
        insight_text = ai_service.generate_insight(analytics_data)
        
        return AIInsight(
            insight=insight_text,
            generated_at=datetime.now()
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating insights: {str(e)}")

@router.get("/platform-stats")
async def get_platform_statistics(db: Session = Depends(get_db)):
    """Get platform-specific statistics"""
    try:
        # Get posts by platform
        platform_stats = {}
        
        # This would require a more complex query to extract platform data from JSON
        # For now, return mock data
        platform_stats = {
            "facebook": {"posts": 15, "engagement_rate": 0.045, "reach": 1250},
            "twitter": {"posts": 12, "engagement_rate": 0.032, "reach": 890},
            "instagram": {"posts": 18, "engagement_rate": 0.067, "reach": 2100},
            "linkedin": {"posts": 8, "engagement_rate": 0.023, "reach": 450}
        }
        
        return platform_stats
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching platform stats: {str(e)}")

@router.get("/engagement-trends")
async def get_engagement_trends(days: int = 30, db: Session = Depends(get_db)):
    """Get engagement trends over time"""
    try:
        # Calculate date range
        end_date = datetime.now()
        start_date = end_date - timedelta(days=days)
        
        # Get posts published in the date range
        posts = db.query(ScheduledPost).filter(
            ScheduledPost.status == "published",
            ScheduledPost.published_at >= start_date,
            ScheduledPost.published_at <= end_date
        ).all()
        
        # Mock engagement data (in a real app, this would come from social media APIs)
        trends = []
        for i in range(days):
            date = start_date + timedelta(days=i)
            daily_posts = len([p for p in posts if p.published_at and p.published_at.date() == date.date()])
            
            trends.append({
                "date": date.isoformat(),
                "posts": daily_posts,
                "engagement": random.randint(50, 200) if daily_posts > 0 else 0,
                "reach": random.randint(100, 500) if daily_posts > 0 else 0
            })
        
        return {
            "period_days": days,
            "trends": trends,
            "total_posts": len(posts),
            "avg_engagement": sum(t["engagement"] for t in trends) / len(trends) if trends else 0
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching engagement trends: {str(e)}")

@router.get("/content-performance")
async def get_content_performance(db: Session = Depends(get_db)):
    """Get content performance analysis"""
    try:
        # Get recent published posts
        recent_posts = db.query(ScheduledPost).filter(
            ScheduledPost.status == "published"
        ).order_by(ScheduledPost.published_at.desc()).limit(10).all()
        
        # Mock performance data
        performance_data = []
        for post in recent_posts:
            performance_data.append({
                "post_id": post.id,
                "content_preview": post.content[:50] + "..." if len(post.content) > 50 else post.content,
                "platforms": post.platforms,
                "published_at": post.published_at.isoformat() if post.published_at else None,
                "engagement_score": random.randint(60, 95),
                "reach": random.randint(100, 1000),
                "likes": random.randint(10, 200),
                "shares": random.randint(1, 50)
            })
        
        return {
            "top_performing": sorted(performance_data, key=lambda x: x["engagement_score"], reverse=True)[:5],
            "recent_posts": performance_data,
            "avg_engagement": sum(p["engagement_score"] for p in performance_data) / len(performance_data) if performance_data else 0
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching content performance: {str(e)}")
