from src.models.base import db, BaseModel

class Appointment(BaseModel):
    __tablename__ = 'appointments'
    
    client_id = db.Column(db.String(36), db.ForeignKey('clients.id'), nullable=False)
    professional_id = db.Column(db.String(36), db.ForeignKey('professionals.id'), nullable=False)
    service_id = db.Column(db.String(36), db.ForeignKey('services.id'), nullable=False)
    saloon_id = db.Column(db.String(36), db.ForeignKey('saloons.id'), nullable=False)
    
    start_time = db.Column(db.DateTime, nullable=False)
    end_time = db.Column(db.DateTime, nullable=False)
    price = db.Column(db.Numeric(10, 2), nullable=False)
    status = db.Column(db.String(20), default='scheduled')  # scheduled, confirmed, completed, cancelled
    notes = db.Column(db.Text)
    
    # Relacionamentos
    financial_transactions = db.relationship('FinancialTransaction', backref='appointment', lazy=True)
    
    def __repr__(self):
        return f'<Appointment {self.id} - {self.status}>'

