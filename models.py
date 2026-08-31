# shared/models.py
# Basic DTOs / schemas used across services (Python sample)

from dataclasses import dataclass
from typing import Optional, List

@dataclass
class User:
    id: str
    name: str
    email: str
    phone: Optional[str] = None
    role: str = "customer"  # customer | courier | admin

@dataclass
class Booking:
    id: str
    customer_id: str
    pickup_address: str
    delivery_address: str
    status: str  # created, assigned, in_transit, delivered, cancelled
    courier_id: Optional[str] = None
    price_cents: int = 0

@dataclass
class TrackingEvent:
    booking_id: str
    timestamp: str
    location: dict  # {lat, lon}
    status: str
