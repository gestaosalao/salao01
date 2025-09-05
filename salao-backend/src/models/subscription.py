from src.models.base import db, BaseModel

class Subscription(BaseModel):
    __tablename__ = 'subscriptions'
    
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    plan_id = db.Column(db.String(36), db.ForeignKey('plans.id'), nullable=False)
    
    start_date = db.Column(db.DateTime, nullable=False)
    end_date = db.Column(db.DateTime)
    status = db.Column(db.String(20), default='active')  # active, cancelled, expired
    
    def __repr__(self):
        return f'<Subscription {self.user_id} - {self.status}>'

