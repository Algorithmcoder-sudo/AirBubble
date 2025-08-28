from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

class ProductCategory(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    type: str  # 'air-bubble', 'stretch', 'corrugated', 'cello-tape', 'paper-bags'
    description: str
    product_count: int
    background_image: str
    thumbnail_url: str
    features: List[str]
    specifications: Dict[str, Any]
    display_order: int = 0
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProductCategoryCreate(BaseModel):
    name: str
    type: str
    description: str
    product_count: int
    background_image: str
    thumbnail_url: str
    features: List[str]
    specifications: Dict[str, Any]
    display_order: int = 0
    is_active: bool = True

class ProductCategoryUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None
    description: Optional[str] = None
    product_count: Optional[int] = None
    background_image: Optional[str] = None
    thumbnail_url: Optional[str] = None
    features: Optional[List[str]] = None
    specifications: Optional[Dict[str, Any]] = None
    display_order: Optional[int] = None
    is_active: Optional[bool] = None