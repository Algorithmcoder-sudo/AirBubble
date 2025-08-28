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


# Define Models (keeping existing for compatibility)
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# API Response Models
class ApiResponse(BaseModel):
    success: bool = True
    message: str = "Success"
    data: Optional[dict] = None

class PaginationResponse(BaseModel):
    page: int
    limit: int
    total: int
    total_pages: int

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Mahavir Traders API - Premium Packaging Solutions"}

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

# =================== COMPANY ENDPOINTS ===================
@api_router.get("/company/info", response_model=Company)
async def get_company_info():
    company = await db.company.find_one()
    if not company:
        # Create default company info if none exists
        default_company = Company(
            name="Mahavir Traders",
            tagline="Premium Packaging Redefined",
            description="Where luxury meets functionality. Experience the finest packaging solutions crafted with precision and designed for excellence.",
            established_year="2010"
        )
        await db.company.insert_one(default_company.dict())
        return default_company
    
    return Company(**company)

@api_router.put("/company/info", response_model=Company)
async def update_company_info(company_update: CompanyUpdate):
    company = await db.company.find_one()
    if not company:
        raise HTTPException(status_code=404, detail="Company info not found")
    
    update_data = company_update.dict(exclude_unset=True)
    update_data["updated_at"] = datetime.utcnow()
    
    await db.company.update_one({"id": company["id"]}, {"$set": update_data})
    updated_company = await db.company.find_one({"id": company["id"]})
    
    return Company(**updated_company)

# =================== PRODUCT CATEGORY ENDPOINTS ===================
@api_router.get("/products/categories", response_model=List[ProductCategory])
async def get_product_categories():
    categories = await db.product_categories.find({"is_active": True}).sort("display_order", 1).to_list(100)
    if not categories:
        # Seed with default data if empty
        await seed_product_categories()
        categories = await db.product_categories.find({"is_active": True}).sort("display_order", 1).to_list(100)
    
    return [ProductCategory(**category) for category in categories]

@api_router.get("/products/categories/{category_id}", response_model=ProductCategory)
async def get_product_category(category_id: str):
    category = await db.product_categories.find_one({"id": category_id, "is_active": True})
    if not category:
        raise HTTPException(status_code=404, detail="Product category not found")
    
    return ProductCategory(**category)

@api_router.post("/products/categories", response_model=ProductCategory)
async def create_product_category(category_data: ProductCategoryCreate):
    category = ProductCategory(**category_data.dict())
    await db.product_categories.insert_one(category.dict())
    return category

# =================== INTERACTIVE ELEMENTS ENDPOINTS ===================
@api_router.get("/interactive/bubble-wrap")
async def get_bubble_wrap_config():
    element = await db.interactive_elements.find_one({"type": "bubble-wrap", "is_active": True})
    if not element:
        # Return default config
        return {
            "bubbleCount": 40,
            "rows": 5,
            "cols": 8,
            "revealContent": [
                "Premium Protection", "Crystal Clear", "Anti-Static", "Lightweight",
                "Recyclable", "Moisture Resistant", "Flexible", "Cost Effective",
                "Multi-Layer", "Tear Resistant", "UV Stable", "Food Grade",
                "Cushioning", "Shock Absorbing", "Temperature Stable", "Chemical Resistant",
                "Puncture Resistant", "Stretch Resistant", "Long Lasting", "Versatile",
                "Easy to Use", "Space Efficient", "Eco-Friendly", "Reliable",
                "High Quality", "Durable", "Safe", "Tested",
                "Certified", "Premium Grade", "Professional", "Industrial",
                "Commercial", "Retail Ready", "Export Quality", "Made in India",
                "ISO Certified", "Quality Assured", "Trusted", "Excellence"
            ]
        }
    
    return element["config"]

@api_router.get("/interactive/stretch-film")
async def get_stretch_film_config():
    element = await db.interactive_elements.find_one({"type": "stretch-film", "is_active": True})
    if not element:
        return {
            "maxStretch": 300,
            "transparency": 95,
            "clingStrength": "High",
            "revealSpecs": {
                "thickness": "15-25 microns",
                "material": "Premium LLDPE",
                "stretch": "Up to 300%",
                "cling": "Superior adhesion"
            }
        }
    
    return element["config"]

@api_router.get("/interactive/corrugated-box")
async def get_corrugated_box_config():
    element = await db.interactive_elements.find_one({"type": "corrugated-box", "is_active": True})
    if not element:
        return {
            "openingStages": ["lid_lift", "contents_reveal", "specs_display"],
            "contents": [
                {"name": "Air Bubble Rolls", "color": "blue"},
                {"name": "Stretch Films", "color": "green"},
                {"name": "Tapes & Adhesives", "color": "red"}
            ],
            "specifications": [
                {"name": "Single Wall", "description": "3mm thickness, lightweight yet strong"},
                {"name": "Double Wall", "description": "6mm thickness, maximum protection"},
                {"name": "Triple Wall", "description": "15mm thickness, heavy-duty applications"}
            ]
        }
    
    return element["config"]

# =================== TESTIMONIALS ENDPOINTS ===================
@api_router.get("/testimonials")
async def get_testimonials(
    limit: int = Query(10, ge=1, le=50),
    page: int = Query(1, ge=1),
    featured: Optional[bool] = None
):
    skip = (page - 1) * limit
    filter_query = {"is_approved": True}
    
    if featured is not None:
        filter_query["featured"] = featured
    
    total = await db.testimonials.count_documents(filter_query)
    testimonials = await db.testimonials.find(filter_query).skip(skip).limit(limit).sort("created_at", -1).to_list(limit)
    
    if not testimonials:
        # Seed with default testimonials if empty
        await seed_testimonials()
        testimonials = await db.testimonials.find(filter_query).skip(skip).limit(limit).sort("created_at", -1).to_list(limit)
        total = await db.testimonials.count_documents(filter_query)
    
    return {
        "testimonials": [Testimonial(**testimonial) for testimonial in testimonials],
        "pagination": PaginationResponse(
            page=page,
            limit=limit,
            total=total,
            total_pages=(total + limit - 1) // limit
        )
    }

@api_router.post("/testimonials", response_model=ApiResponse)
async def create_testimonial(testimonial_data: TestimonialCreate):
    testimonial = Testimonial(**testimonial_data.dict(), is_approved=False)  # Requires manual approval
    await db.testimonials.insert_one(testimonial.dict())
    
    return ApiResponse(
        success=True,
        message="Thank you for your testimonial! It will be reviewed and published soon.",
        data={"testimonial_id": testimonial.id}
    )

# =================== CONTACT ENDPOINTS ===================
@api_router.get("/contact/info", response_model=ContactInfo)
async def get_contact_info():
    contact = await db.contact_info.find_one()
    if not contact:
        # Create default contact info
        default_contact = ContactInfo(
            phone="+91 98765 43210",
            email="info@mahavirtraders.com",
            address="Industrial Estate, Packaging Hub, Mumbai - 400001",
            business_hours="Mon-Sat: 9:00 AM - 6:00 PM",
            social_links={
                "facebook": "https://facebook.com/mahavirtraders",
                "twitter": "https://twitter.com/mahavirtraders",
                "instagram": "https://instagram.com/mahavirtraders",
                "linkedin": "https://linkedin.com/company/mahavirtraders"
            }
        )
        await db.contact_info.insert_one(default_contact.dict())
        return default_contact
    
    return ContactInfo(**contact)

@api_router.post("/contact/inquiry", response_model=ApiResponse)
async def submit_inquiry(inquiry_data: InquiryCreate):
    inquiry = Inquiry(**inquiry_data.dict())
    await db.inquiries.insert_one(inquiry.dict())
    
    # TODO: Send email notification to admin
    # await send_inquiry_notification(inquiry)
    
    return ApiResponse(
        success=True,
        message="Your inquiry has been submitted successfully. We will contact you soon!",
        data={"inquiry_id": inquiry.id}
    )

@api_router.post("/contact/newsletter", response_model=ApiResponse)
async def subscribe_newsletter(subscription_data: NewsletterCreate):
    # Check if email already exists
    existing = await db.newsletter_subscriptions.find_one({"email": subscription_data.email})
    if existing:
        return ApiResponse(
            success=True,
            message="You are already subscribed to our newsletter!",
            data={"subscription_id": existing["id"]}
        )
    
    subscription = NewsletterSubscription(**subscription_data.dict())
    await db.newsletter_subscriptions.insert_one(subscription.dict())
    
    return ApiResponse(
        success=True,
        message="Successfully subscribed to our newsletter!",
        data={"subscription_id": subscription.id}
    )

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
