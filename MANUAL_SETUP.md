# Manual Setup Guide

If the automated startup scripts are having issues, follow this manual setup guide:

## Backend Setup (Terminal 1)

```bash
# Navigate to backend directory
cd backend

# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies one by one to avoid conflicts
pip install --upgrade pip
pip install fastapi
pip install uvicorn
pip install sqlalchemy
pip install python-multipart
pip install apscheduler
pip install python-dotenv
pip install requests
pip install pydantic

# Try to install Pillow (image processing)
pip install pillow

# If Pillow fails, you can skip it for now
# The app will work without image processing features

# Initialize database
python init_db.py

# Start the backend server
python main.py
```

## Frontend Setup (Terminal 2)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Test Page**: http://localhost:3000/test

## Troubleshooting

### Backend Issues

1. **Pillow Installation Fails**
   - Skip Pillow for now: `pip install --no-deps pillow` or remove from requirements
   - The app will work without image processing

2. **Database Issues**
   - Make sure you're in the backend directory
   - Check if `init_db.py` runs without errors

3. **Module Not Found Errors**
   - Make sure virtual environment is activated
   - Reinstall dependencies: `pip install -r requirements.txt`

### Frontend Issues

1. **npm install fails**
   - Clear cache: `npm cache clean --force`
   - Delete node_modules: `rm -rf node_modules` and `npm install`

2. **Next.js dev script not found**
   - Check package.json has the dev script
   - Try: `npx next dev`

### General Issues

1. **Port Already in Use**
   - Kill processes using ports 3000/8000
   - `lsof -ti:3000 | xargs kill -9`
   - `lsof -ti:8000 | xargs kill -9`

2. **Permission Issues**
   - Make scripts executable: `chmod +x start_simple.sh`
   - Run with proper permissions

## Alternative: Docker Setup

If you have Docker installed:

```bash
# Backend with Docker
cd backend
docker build -t social-scheduler-backend .
docker run -p 8000:8000 social-scheduler-backend

# Frontend with Docker
cd frontend
docker build -t social-scheduler-frontend .
docker run -p 3000:3000 social-scheduler-frontend
```

## Testing the Setup

1. **Backend Health Check**
   ```bash
   curl http://localhost:8000/health
   ```

2. **Frontend Check**
   - Open http://localhost:3000 in browser
   - Should see the homepage

3. **API Test**
   - Go to http://localhost:3000/test
   - Run the API test suite

## Production Deployment

For production deployment:

1. **Backend**
   - Use Gunicorn: `gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker`
   - Set up reverse proxy with Nginx
   - Use production database (MySQL/PostgreSQL)

2. **Frontend**
   - Build: `npm run build`
   - Serve with: `npm start`
   - Or deploy to Vercel/Netlify

## Support

If you're still having issues:

1. Check the logs in both terminals
2. Verify all dependencies are installed
3. Make sure ports 3000 and 8000 are available
4. Try the manual setup steps above
