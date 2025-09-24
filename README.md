# Social Media Scheduler - Full Stack Web Application

A comprehensive AI-powered social media scheduling platform built with FastAPI, Next.js, and MySQL. This application includes three main challenges:

1. **AI Agent with Social Posting & Scheduling** - Core functionality
2. **Product Customization Preview** - Mini task
3. **Analytics Dashboard** - Mini task

## 🚀 Features

### Challenge 1: AI Agent with Social Posting & Scheduling
- ✅ Schedule posts across multiple social platforms (Facebook, Twitter, Instagram, LinkedIn)
- ✅ Upload images with posts
- ✅ Background scheduler using APScheduler for auto-publishing
- ✅ AI-powered hashtag suggestions
- ✅ Optimal posting time recommendations
- ✅ Content engagement analysis
- ✅ MySQL database storage
- ✅ RESTful API endpoints

### Challenge 2: Product Customization Preview
- ✅ Add text overlays to product images (T-shirt, Mug, Poster)
- ✅ Real-time preview with canvas rendering
- ✅ Save customizations to database
- ✅ Download preview images
- ✅ "My Designs" collection view

### Challenge 3: Analytics Dashboard
- ✅ Performance metrics and statistics
- ✅ Interactive charts (Recharts)
- ✅ AI-generated insights
- ✅ Platform-specific analytics
- ✅ Engagement trends over time
- ✅ Content performance analysis

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern, fast web framework for building APIs
- **SQLAlchemy** - SQL toolkit and ORM
- **MySQL/SQLite** - Database (configurable)
- **APScheduler** - Advanced Python Scheduler
- **Pillow** - Python Imaging Library
- **Pydantic** - Data validation using Python type annotations

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **Lucide React** - Beautiful icons

### AI Features
- **Mock AI Service** - Simulated AI for hashtag suggestions, posting times, and insights
- **Content Analysis** - Engagement scoring and recommendations
- **Smart Insights** - AI-generated performance insights

## 📋 Prerequisites

- Python 3.8+
- Node.js 18+
- MySQL (optional, SQLite works out of the box)
- Git

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)
```bash
# Clone the repository
git clone <repository-url>
cd social-media-scheduler

# Run the simple startup script
./start_simple.sh
```

### Option 2: Manual Setup

#### 1. Backend Setup (Terminal 1)
```bash
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install --upgrade pip
pip install fastapi uvicorn sqlalchemy python-multipart apscheduler python-dotenv requests pydantic

# Try to install Pillow (optional)
pip install pillow

# Initialize database
python init_db.py

# Start the backend server
python main.py
```

#### 2. Frontend Setup (Terminal 2)
```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Option 3: Troubleshooting Setup
If you encounter issues, see [MANUAL_SETUP.md](MANUAL_SETUP.md) for detailed troubleshooting steps.

## 🌐 Access Points
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Test Suite**: http://localhost:3000/test

## 🔧 Configuration

### Database Configuration

The application uses SQLite by default. To use MySQL:

1. Create a `.env` file in the backend directory:
```env
DATABASE_URL=mysql+pymysql://username:password@localhost:3306/social_scheduler
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

2. Update the database URL in `backend/models/database.py` if needed.

### Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
DATABASE_URL=sqlite:///./social_scheduler.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

### Key API Endpoints

#### Social Posts
- `POST /api/social-posts/schedule` - Schedule a new post
- `GET /api/social-posts/` - Get all scheduled posts
- `GET /api/social-posts/{post_id}` - Get specific post
- `DELETE /api/social-posts/{post_id}` - Cancel scheduled post
- `POST /api/social-posts/suggest-hashtags` - Get hashtag suggestions
- `POST /api/social-posts/suggest-posting-time` - Get optimal posting time
- `POST /api/social-posts/analyze-content` - Analyze content engagement

#### Product Customization
- `POST /api/product-customization/create` - Create customization
- `GET /api/product-customization/` - Get all customizations
- `GET /api/product-customization/{id}` - Get specific customization

#### Analytics
- `GET /api/analytics/dashboard` - Get dashboard data
- `GET /api/analytics/insights` - Get AI insights
- `GET /api/analytics/platform-stats` - Get platform statistics
- `GET /api/analytics/engagement-trends` - Get engagement trends
- `GET /api/analytics/content-performance` - Get content performance

## 🎯 Usage Guide

### 1. Social Media Scheduling

1. Navigate to the "Social Posts" page
2. Click "Schedule New Post"
3. Enter your content
4. Select target platforms
5. Choose scheduled time
6. Upload an image (optional)
7. Use AI features:
   - Get hashtag suggestions
   - Analyze content engagement
   - Get optimal posting times
8. Submit the post

### 2. Product Customization

1. Navigate to the "Product Design" page
2. Select a product type (T-shirt, Mug, Poster)
3. Enter custom text
4. Upload a custom image (optional)
5. Preview your design
6. Save or download the design

### 3. Analytics Dashboard

1. Navigate to the "Analytics" page
2. View key metrics and performance data
3. Check AI-generated insights
4. Analyze engagement trends
5. Review content performance

## 🤖 AI Features

### Hashtag Suggestions
- Analyzes content for relevant hashtags
- Suggests popular and trending hashtags
- Categorizes hashtags by topic

### Optimal Posting Times
- Platform-specific recommendations
- Based on audience activity patterns
- Confidence scoring

### Content Analysis
- Engagement score calculation
- Factor identification
- Improvement suggestions

### Performance Insights
- AI-generated insights based on analytics
- Actionable recommendations
- Performance trend analysis

## 🗄️ Database Schema

### ScheduledPost Table
- `id` - Primary key
- `content` - Post content
- `image_path` - Path to uploaded image
- `platforms` - JSON array of target platforms
- `scheduled_time` - When to publish
- `status` - scheduled/published/failed
- `created_at` - Creation timestamp
- `published_at` - Publication timestamp
- `error_message` - Error details if failed

### ProductCustomization Table
- `id` - Primary key
- `product_id` - Product identifier
- `text_overlay` - Custom text
- `image_path` - Path to customized image
- `created_at` - Creation timestamp

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest tests/
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Set up a production database (MySQL recommended)
2. Configure environment variables
3. Use a production WSGI server like Gunicorn
4. Set up reverse proxy with Nginx

### Frontend Deployment
1. Build the production version:
```bash
npm run build
```
2. Deploy to Vercel, Netlify, or your preferred platform

## 📝 Development Notes

### Mock Social Media APIs
The application uses mock social media APIs for demonstration purposes. In a production environment, you would integrate with real social media APIs:

- Facebook Graph API
- Twitter API v2
- Instagram Basic Display API
- LinkedIn Marketing API

### Background Scheduler
The APScheduler runs in the background to automatically publish scheduled posts. In production, consider using:

- Celery with Redis/RabbitMQ
- Cron jobs
- Cloud functions (AWS Lambda, Google Cloud Functions)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For questions or support, please contact:
- Email: abedintech.02@gmail.com
- GitHub Issues: [Create an issue](https://github.com/your-repo/issues)

## 🎉 Acknowledgments

- FastAPI team for the excellent framework
- Next.js team for the amazing React framework
- Recharts for beautiful charting components
- All open-source contributors

---

**Built with ❤️ for the Full Stack Web Developer Interview Challenge**
