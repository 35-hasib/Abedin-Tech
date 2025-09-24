from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
from enum import Enum

class Platform(str, Enum):
    FACEBOOK = "facebook"
    TWITTER = "twitter"
    INSTAGRAM = "instagram"
    LINKEDIN = "linkedin"

class PostStatus(str, Enum):
    SCHEDULED = "scheduled"
    PUBLISHED = "published"
    FAILED = "failed"

class ScheduledPostCreate(BaseModel):
    content: str
    platforms: List[Platform]
    scheduled_time: datetime

class ScheduledPostResponse(BaseModel):
    id: int
    content: str
    image_path: Optional[str]
    platforms: List[str]
    scheduled_time: datetime
    status: str
    created_at: datetime
    published_at: Optional[datetime]
    error_message: Optional[str]
    
    class Config:
        from_attributes = True

class ProductCustomizationCreate(BaseModel):
    product_id: str
    text_overlay: str

class ProductCustomizationResponse(BaseModel):
    id: int
    product_id: str
    text_overlay: str
    image_path: Optional[str]
    created_at: datetime
    
    class Config:
        from_attributes = True

class AnalyticsData(BaseModel):
    posts_published: int
    posts_scheduled: int
    posts_failed: int
    total_posts: int

class AIInsight(BaseModel):
    insight: str
    generated_at: datetime
