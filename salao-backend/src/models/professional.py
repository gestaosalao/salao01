from src.models.base import db, BaseModel

class Professional(BaseModel):
    __tablename__ = 'professionals'
    
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    phone = db.Column(db.String(20))
    saloon_id = db.Column(db.String(36), db.ForeignKey('saloons.id'), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    commission_percentage = db.Column(db.Numeric(5, 2), default=0.0)
    
    # Relacionamentos
    appointments = db.relationship('Appointment', backref='professional', lazy=True)
    
    def __repr__(self):
        return f'<Professional {self.name}>'

