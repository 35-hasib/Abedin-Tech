#!/usr/bin/env python3
"""
Database initialization script
Run this to create the database tables
"""

from models.database import engine, Base
from models.schemas import ScheduledPost, ProductCustomization

def init_database():
    """Initialize the database with all tables"""
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")

if __name__ == "__main__":
    init_database()
