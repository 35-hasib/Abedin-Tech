from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
import os
import shutil
from models.database import get_db
from models.schemas import ScheduledPost
from models.pydantic_models import ScheduledPostCreate, ScheduledPostResponse, Platform
from services.scheduler_service import SchedulerService
from services.ai_service import AIService

router = APIRouter(prefix="/api/social-posts", tags=["social-posts"])
scheduler_service = SchedulerService()
ai_service = AIService()

# Create uploads directory if it doesn't exist
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/schedule", response_model=ScheduledPostResponse)
async def schedule_post(
    content: str = Form(...),
    platforms: str = Form(...),  # JSON string of platforms
    scheduled_time: str = Form(...),  # ISO datetime string
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    """Schedule a new social media post"""
    try:
        # Parse platforms from JSON string
        import json
        platform_list = json.loads(platforms)
        
        # Parse scheduled time
        scheduled_datetime = datetime.fromisoformat(scheduled_time.replace('Z', '+00:00'))
        
        # Handle image upload
        image_path = None
        if image:
            # Save uploaded image
            image_filename = f"{datetime.now().timestamp()}_{image.filename}"
            image_path = os.path.join(UPLOAD_DIR, image_filename)
            
            with open(image_path, "wb") as buffer:
                shutil.copyfileobj(image.file, buffer)
        
        # Create scheduled post in database
        db_post = ScheduledPost(
            content=content,
            image_path=image_path,
            platforms=platform_list,
            scheduled_time=scheduled_datetime,
            status="scheduled"
        )
        
        db.add(db_post)
        db.commit()
        db.refresh(db_post)
        
        # Schedule the post
        scheduler_service.schedule_post(
            post_id=db_post.id,
            scheduled_time=scheduled_datetime,
            platforms=platform_list,
            content=content,
            image_path=image_path
        )
        
        return db_post
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error scheduling post: {str(e)}")

@router.get("/", response_model=List[ScheduledPostResponse])
async def get_scheduled_posts(
    status: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get all scheduled posts, optionally filtered by status"""
    query = db.query(ScheduledPost)
    
    if status:
        query = query.filter(ScheduledPost.status == status)
    
    posts = query.order_by(ScheduledPost.scheduled_time.desc()).all()
    return posts

@router.get("/{post_id}", response_model=ScheduledPostResponse)
async def get_scheduled_post(post_id: int, db: Session = Depends(get_db)):
    """Get a specific scheduled post"""
    post = db.query(ScheduledPost).filter(ScheduledPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post

@router.delete("/{post_id}")
async def cancel_scheduled_post(post_id: int, db: Session = Depends(get_db)):
    """Cancel a scheduled post"""
    post = db.query(ScheduledPost).filter(ScheduledPost.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    if post.status != "scheduled":
        raise HTTPException(status_code=400, detail="Can only cancel scheduled posts")
    
    # Cancel the scheduled job
    scheduler_service.cancel_scheduled_post(post_id)
    
    # Update database
    post.status = "cancelled"
    db.commit()
    
    return {"message": "Post cancelled successfully"}

@router.post("/suggest-hashtags")
async def suggest_hashtags(content: str, count: int = 5):
    """Get AI-suggested hashtags for content"""
    hashtags = ai_service.suggest_hashtags(content, count)
    return {"hashtags": hashtags, "content": content}

@router.post("/suggest-posting-time")
async def suggest_posting_time(platform: str):
    """Get AI-suggested optimal posting time for platform"""
    suggestion = ai_service.suggest_posting_time(platform)
    return suggestion

@router.post("/analyze-content")
async def analyze_content(content: str):
    """Analyze content for engagement potential"""
    analysis = ai_service.analyze_content_engagement(content)
    return analysis
