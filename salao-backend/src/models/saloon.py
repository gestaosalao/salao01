from src.models.base import db, BaseModel

class Saloon(BaseModel):
    __tablename__ = 'saloons'
    
    name = db.Column(db.String(100), nullable=False)
    address = db.Column(db.String(255))
    phone = db.Column(db.String(20))
    email = db.Column(db.String(120))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    
    # Relacionamentos
    services = db.relationship('Service', backref='saloon', lazy=True, cascade='all, delete-orphan')
    professionals = db.relationship('Professional', backref='saloon', lazy=True, cascade='all, delete-orphan')
    clients = db.relationship('Client', backref='saloon', lazy=True, cascade='all, delete-orphan')
    appointments = db.relationship('Appointment', backref='saloon', lazy=True, cascade='all, delete-orphan')
    financial_transactions = db.relationship('FinancialTransaction', backref='saloon', lazy=True, cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Saloon {self.name}>'

