from fastapi import FastAPI, APIRouter, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime

# Import models
from models.company import Company, CompanyCreate, CompanyUpdate
from models.product_category import ProductCategory, ProductCategoryCreate, ProductCategoryUpdate
from models.testimonial import Testimonial, TestimonialCreate, TestimonialUpdate
from models.contact import ContactInfo, ContactInfoUpdate, Inquiry, InquiryCreate, NewsletterSubscription, NewsletterCreate
from models.interactive_element import InteractiveElement, InteractiveElementCreate, InteractiveElementUpdate


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Seed functions
async def seed_product_categories():
    """Seed default product categories if none exist"""
    default_categories = [
        {
            "name": "Air Bubble Rolls",
            "type": "air-bubble",
            "description": "Premium quality air bubble rolls for superior protection",
            "product_count": 15,
            "background_image": "/images/categories/air-bubble-bg.jpg",
            "thumbnail_url": "/images/categories/air-bubble-thumb.jpg",
            "features": ["Lightweight", "Shock Absorbing", "Moisture Resistant", "Recyclable"],
            "specifications": {
                "thickness": "10-50mm",
                "width": "500-1500mm",
                "material": "LDPE",
                "temperature_range": "-40°C to +80°C"
            },
            "display_order": 1,
            "is_active": True
        },
        {
            "name": "Stretch Films",
            "type": "stretch",
            "description": "High-performance stretch films for secure packaging",
            "product_count": 12,
            "background_image": "/images/categories/stretch-film-bg.jpg",
            "thumbnail_url": "/images/categories/stretch-film-thumb.jpg",
            "features": ["High Stretch", "Superior Cling", "Puncture Resistant", "Crystal Clear"],
            "specifications": {
                "thickness": "12-25 microns",
                "stretch_ratio": "Up to 300%",
                "material": "LLDPE",
                "cling_level": "High"
            },
            "display_order": 2,
            "is_active": True
        },
        {
            "name": "Corrugated Boxes",
            "type": "corrugated",
            "description": "Durable corrugated boxes for all shipping needs",
            "product_count": 25,
            "background_image": "/images/categories/corrugated-bg.jpg",
            "thumbnail_url": "/images/categories/corrugated-thumb.jpg",
            "features": ["Lightweight", "Strong", "Stackable", "Eco-Friendly"],
            "specifications": {
                "wall_types": "Single, Double, Triple Wall",
                "sizes": "Custom & Standard",
                "material": "Recycled Kraft",
                "strength": "32-44 ECT"
            },
            "display_order": 3,
            "is_active": True
        }
    ]
    
    for category_data in default_categories:
        category = ProductCategory(**category_data)
        await db.product_categories.insert_one(category.dict())

async def seed_testimonials():
    """Seed default testimonials if none exist"""
    default_testimonials = [
        {
            "name": "Rajesh Kumar",
            "company": "Kumar Electronics",
            "rating": 5,
            "review": "Excellent quality packaging materials. Our products reach customers in perfect condition every time.",
            "featured": True,
            "is_approved": True,
            "email": "rajesh@kumarelectronics.com"
        },
        {
            "name": "Priya Sharma",
            "company": "Sharma Textiles",
            "rating": 5,
            "review": "Outstanding service and premium quality bubble wraps. Highly recommended for fragile items.",
            "featured": True,
            "is_approved": True,
            "email": "priya@sharmatextiles.com"
        },
        {
            "name": "Amit Patel",
            "company": "Patel Industries",
            "rating": 4,
            "review": "Great variety of packaging solutions. The stretch films are particularly impressive.",
            "featured": False,
            "is_approved": True,
            "email": "amit@patelindustries.com"
        }
    ]
    
    for testimonial_data in default_testimonials:
        testimonial = Testimonial(**testimonial_data)
        await db.testimonials.insert_one(testimonial.dict())


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
