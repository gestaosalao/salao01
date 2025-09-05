from src.models.base import db, BaseModel

class FinancialTransaction(BaseModel):
    __tablename__ = 'financial_transactions'
    
    saloon_id = db.Column(db.String(36), db.ForeignKey('saloons.id'), nullable=False)
    appointment_id = db.Column(db.String(36), db.ForeignKey('appointments.id'), nullable=True)
    
    amount = db.Column(db.Numeric(10, 2), nullable=False)
    transaction_type = db.Column(db.String(20), nullable=False)  # income, expense
    category = db.Column(db.String(50))  # service, product, commission, etc.
    description = db.Column(db.Text)
    transaction_date = db.Column(db.DateTime, nullable=False)
    payment_method = db.Column(db.String(20))  # cash, card, pix, etc.
    
    def __repr__(self):
        return f'<FinancialTransaction {self.amount} - {self.transaction_type}>'

