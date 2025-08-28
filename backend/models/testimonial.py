from pydantic import BaseModel, Field, validator
from typing import Optional
from datetime import datetime
import uuid

class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: str
    rating: int = Field(ge=1, le=5)
    review: str
    featured: bool = False
    is_approved: bool = False
    email: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    @validator('rating')
    def validate_rating(cls, v):
        if not 1 <= v <= 5:
            raise ValueError('Rating must be between 1 and 5')
        return v

class TestimonialCreate(BaseModel):
    name: str
    company: str
    rating: int = Field(ge=1, le=5)
    review: str
    email: Optional[str] = None

class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    company: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    review: Optional[str] = None
    featured: Optional[bool] = None
    is_approved: Optional[bool] = None
    email: Optional[str] = None