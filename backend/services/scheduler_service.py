from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.date import DateTrigger
from sqlalchemy.orm import Session
from models.schemas import ScheduledPost
from services.social_media_service import SocialMediaService
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class SchedulerService:
    def __init__(self):
        self.scheduler = AsyncIOScheduler()
        self.social_service = SocialMediaService()
        self._started = False
    
    def start_scheduler(self):
        """Start the scheduler if not already started"""
        if not self._started:
            try:
                self.scheduler.start()
                self._started = True
                logger.info("Scheduler started successfully")
            except Exception as e:
                logger.warning(f"Could not start scheduler: {e}")
                # Continue without scheduler for now
    
    def schedule_post(self, post_id: int, scheduled_time: datetime, platforms: list, content: str, image_path: str = None):
        """Schedule a post for future publishing"""
        
        if not self._started:
            logger.warning("Scheduler not started, post will not be automatically published")
            return
        
        def publish_post():
            """Function to execute when the scheduled time arrives"""
            import asyncio
            asyncio.create_task(self._publish_scheduled_post(post_id, platforms, content, image_path))
        
        try:
            # Schedule the job
            self.scheduler.add_job(
                publish_post,
                trigger=DateTrigger(run_date=scheduled_time),
                id=f"post_{post_id}",
                replace_existing=True
            )
            
            logger.info(f"Scheduled post {post_id} for {scheduled_time}")
        except Exception as e:
            logger.error(f"Failed to schedule post {post_id}: {e}")
    
    async def _publish_scheduled_post(self, post_id: int, platforms: list, content: str, image_path: str = None):
        """Publish a scheduled post"""
        from models.database import SessionLocal
        
        db = SessionLocal()
        try:
            # Get the post from database
            post = db.query(ScheduledPost).filter(ScheduledPost.id == post_id).first()
            if not post:
                logger.error(f"Post {post_id} not found")
                return
            
            # Update status to publishing
            post.status = "publishing"
            db.commit()
            
            # Post to social media platforms
            results = await self.social_service.post_to_multiple_platforms(platforms, content, image_path)
            
            # Check results and update status
            successful_platforms = [r for r in results if isinstance(r, dict) and r.get("success")]
            failed_platforms = [r for r in results if isinstance(r, dict) and not r.get("success")]
            
            if successful_platforms:
                post.status = "published"
                post.published_at = datetime.now()
                post.error_message = None
                logger.info(f"Successfully published post {post_id} to {len(successful_platforms)} platforms")
            else:
                post.status = "failed"
                post.error_message = f"Failed to publish to all platforms: {failed_platforms}"
                logger.error(f"Failed to publish post {post_id}: {post.error_message}")
            
            db.commit()
            
        except Exception as e:
            logger.error(f"Error publishing post {post_id}: {str(e)}")
            post.status = "failed"
            post.error_message = str(e)
            db.commit()
        finally:
            db.close()
    
    def cancel_scheduled_post(self, post_id: int):
        """Cancel a scheduled post"""
        if not self._started:
            logger.warning("Scheduler not started, cannot cancel post")
            return
            
        try:
            self.scheduler.remove_job(f"post_{post_id}")
            logger.info(f"Cancelled scheduled post {post_id}")
        except Exception as e:
            logger.error(f"Error cancelling post {post_id}: {str(e)}")
    
    def get_scheduled_jobs(self):
        """Get all scheduled jobs"""
        jobs = []
        for job in self.scheduler.get_jobs():
            jobs.append({
                "id": job.id,
                "next_run_time": job.next_run_time,
                "name": job.name
            })
        return jobs
