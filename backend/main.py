from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
import asyncio
from models.database import engine, Base
from routers import social_posts, product_customization, analytics

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="Social Media Scheduler API",
    description="AI-powered social media scheduling and analytics platform",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],  # Next.js default ports
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create uploads directory
os.makedirs("uploads", exist_ok=True)
os.makedirs("uploads/products", exist_ok=True)

# Mount static files for uploaded images
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include routers
app.include_router(social_posts.router)
app.include_router(product_customization.router)
app.include_router(analytics.router)

@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "Social Media Scheduler API",
        "version": "1.0.0",
        "docs": "/docs",
        "endpoints": {
            "social_posts": "/api/social-posts",
            "product_customization": "/api/product-customization",
            "analytics": "/api/analytics"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "message": "API is running"}

# Add missing import for datetime in product_customization router
import datetime
import random

# Start the scheduler service
@app.on_event("startup")
async def startup_event():
    """Start the scheduler when the app starts"""
    try:
        social_posts.scheduler_service.start_scheduler()
    except Exception as e:
        print(f"Warning: Could not start scheduler: {e}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
