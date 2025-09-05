from src.models.base import db, BaseModel

class Service(BaseModel):
    __tablename__ = 'services'
    
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Numeric(10, 2), nullable=False)
    duration_minutes = db.Column(db.Integer, nullable=False)
    saloon_id = db.Column(db.String(36), db.ForeignKey('saloons.id'), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    
    # Relacionamentos
    appointments = db.relationship('Appointment', backref='service', lazy=True)
    
    def __repr__(self):
        return f'<Service {self.name}>'

