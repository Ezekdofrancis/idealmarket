from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Example product list (can connect to Alibaba API later)
@app.get("/api/products")
def get_products():
    return [
        {
            "id": 1,
            "name": "Wireless Bluetooth Headphones",
            "price": 15000,
            "currency": "₦",
            "category": "Electronics",
            "image": "https://images.unsplash.com/photo-1517059224940-d4af9eec41e5",
            "link": "https://www.alibaba.com?aff_id=IDEALMARKET123",
        },
        {
            "id": 2,
            "name": "Men’s Smart Watch",
            "price": 25000,
            "currency": "₦",
            "category": "Fashion",
            "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
            "link": "https://www.alibaba.com?aff_id=IDEALMARKET123",
        },
        {
            "id": 3,
            "name": "Luxury Sofa Set",
            "price": 80000,
            "currency": "₦",
            "category": "Home",
            "image": "https://images.unsplash.com/photo-1616628188570-1e1f45aef0c3",
            "link": "https://www.alibaba.com?aff_id=IDEALMARKET123",
        },
        {
            "id": 4,
            "name": "Makeup Kit Collection",
            "price": 12000,
            "currency": "₦",
            "category": "Beauty",
            "image": "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
            "link": "https://www.alibaba.com?aff_id=IDEALMARKET123",
        },
        {
            "id": 5,
            "name": "Wireless Phone Charger",
            "price": 7000,
            "currency": "₦",
            "category": "Accessories",
            "image": "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
            "link": "https://www.alibaba.com?aff_id=IDEALMARKET123",
        },
    ]
