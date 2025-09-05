from src.models.base import db, BaseModel

class Client(BaseModel):
    __tablename__ = 'clients'
    
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    phone = db.Column(db.String(20))
    birth_date = db.Column(db.Date)
    notes = db.Column(db.Text)
    saloon_id = db.Column(db.String(36), db.ForeignKey('saloons.id'), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    
    # Relacionamentos
    appointments = db.relationship('Appointment', backref='client', lazy=True)
    
    def __repr__(self):
        return f'<Client {self.name}>'

