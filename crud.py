from sqlalchemy.orm import Session
from models import Item
from schema import ItemCreate

# Create a new item
def create_item(db: Session, item: ItemCreate):
    db_item = Item(name=item.name, price=item.price)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

# Get single item by ID
def get_item(db: Session, item_id: int):
    return db.query(Item).filter(Item.id == item_id).first()

# Get all items
def get_items(db: Session, skip: int = 0, limit: int = 10):
    return db.query(Item).offset(skip).limit(limit).all()

# Update an item
def update_item(db: Session, item_id: int, updated_item: ItemCreate):
    db_item = db.query(Item).filter(Item.id == item_id).first()
    if db_item:
        db_item.name = updated_item.name
        db_item.price = updated_item.price
        db.commit()
        db.refresh(db_item)
    return db_item

# Delete an item
def delete_item(db: Session, item_id: int):
    db_item = db.query(Item).filter(Item.id == item_id).first()
    if db_item:
        db.delete(db_item)
        db.commit()
    return db_item
