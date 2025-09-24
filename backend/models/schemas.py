from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean, JSON
from sqlalchemy.sql import func
from .database import Base

class ScheduledPost(Base):
    __tablename__ = "scheduled_posts"
    
    id = Column(Integer, primary_key=True, index=True)
    content = Column(Text, nullable=False)
    image_path = Column(String(500), nullable=True)
    platforms = Column(JSON, nullable=False)  # List of target platforms
    scheduled_time = Column(DateTime, nullable=False)
    status = Column(String(50), default="scheduled")  # scheduled, published, failed
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    published_at = Column(DateTime, nullable=True)
    error_message = Column(Text, nullable=True)
    
class ProductCustomization(Base):
    __tablename__ = "product_customizations"
    
    id = Column(Integer, primary_key=True, index=True)
    product_id = Column(String(100), nullable=False)
    text_overlay = Column(String(500), nullable=False)
    image_path = Column(String(500), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
