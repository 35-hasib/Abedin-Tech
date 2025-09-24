from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import Optional
from datetime import datetime
from models.database import get_db
from models.schemas import ProductCustomization
from models.pydantic_models import ProductCustomizationCreate, ProductCustomizationResponse
from PIL import Image, ImageDraw, ImageFont
import os
import io
import base64

router = APIRouter(prefix="/api/product-customization", tags=["product-customization"])

# Create uploads directory if it doesn't exist
UPLOAD_DIR = "uploads/products"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/create", response_model=ProductCustomizationResponse)
async def create_customization(
    product_id: str = Form(...),
    text_overlay: str = Form(...),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    """Create a product customization with text overlay"""
    try:
        # Handle image upload and text overlay
        image_path = None
        if image:
            # Save uploaded image
            image_filename = f"{product_id}_{int(datetime.now().timestamp())}_{image.filename}"
            image_path = os.path.join(UPLOAD_DIR, image_filename)
            
            # Process image with text overlay
            image_path = await _add_text_overlay(image, text_overlay, image_path)
        
        # Create customization in database
        db_customization = ProductCustomization(
            product_id=product_id,
            text_overlay=text_overlay,
            image_path=image_path
        )
        
        db.add(db_customization)
        db.commit()
        db.refresh(db_customization)
        
        return db_customization
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error creating customization: {str(e)}")

async def _add_text_overlay(image_file: UploadFile, text: str, output_path: str) -> str:
    """Add text overlay to image"""
    try:
        # Read image
        image_data = await image_file.read()
        image = Image.open(io.BytesIO(image_data))
        
        # Convert to RGB if necessary
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        # Create a copy for drawing
        img_with_text = image.copy()
        draw = ImageDraw.Draw(img_with_text)
        
        # Try to use a default font, fallback to basic font
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 40)
        except:
            font = ImageFont.load_default()
        
        # Get text dimensions
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        # Calculate position (center of image)
        img_width, img_height = image.size
        x = (img_width - text_width) // 2
        y = (img_height - text_height) // 2
        
        # Add text with outline for better visibility
        outline_width = 2
        for adj in range(-outline_width, outline_width + 1):
            for adj2 in range(-outline_width, outline_width + 1):
                draw.text((x + adj, y + adj2), text, font=font, fill="black")
        
        # Add main text
        draw.text((x, y), text, font=font, fill="white")
        
        # Save the image
        img_with_text.save(output_path, "JPEG", quality=95)
        
        return output_path
        
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error processing image: {str(e)}")

@router.get("/", response_model=list[ProductCustomizationResponse])
async def get_customizations(db: Session = Depends(get_db)):
    """Get all product customizations"""
    customizations = db.query(ProductCustomization).order_by(ProductCustomization.created_at.desc()).all()
    return customizations

@router.get("/product/{product_id}", response_model=list[ProductCustomizationResponse])
async def get_customizations_by_product(product_id: str, db: Session = Depends(get_db)):
    """Get customizations for a specific product"""
    customizations = db.query(ProductCustomization).filter(
        ProductCustomization.product_id == product_id
    ).order_by(ProductCustomization.created_at.desc()).all()
    return customizations

@router.get("/{customization_id}", response_model=ProductCustomizationResponse)
async def get_customization(customization_id: int, db: Session = Depends(get_db)):
    """Get a specific customization"""
    customization = db.query(ProductCustomization).filter(
        ProductCustomization.id == customization_id
    ).first()
    
    if not customization:
        raise HTTPException(status_code=404, detail="Customization not found")
    
    return customization
