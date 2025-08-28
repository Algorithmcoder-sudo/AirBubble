from pydantic import BaseModel, Field
from typing import Dict, Any
from datetime import datetime
import uuid

class InteractiveElement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: str  # 'bubble-wrap', 'stretch-film', 'corrugated-box'
    config: Dict[str, Any]
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class InteractiveElementCreate(BaseModel):
    type: str
    config: Dict[str, Any]
    is_active: bool = True

class InteractiveElementUpdate(BaseModel):
    config: Dict[str, Any]
    is_active: bool = True