from src.models.base import db, BaseModel

class Plan(BaseModel):
    __tablename__ = 'plans'
    
    name = db.Column(db.String(50), nullable=False)
    description = db.Column(db.Text)
    price_monthly = db.Column(db.Numeric(10, 2), nullable=False)
    
    # Limites do plano
    max_professionals = db.Column(db.Integer)
    max_appointments = db.Column(db.Integer)
    max_clients = db.Column(db.Integer)
    
    # Recursos do plano
    has_priority_support = db.Column(db.Boolean, default=False)
    has_advanced_reports = db.Column(db.Boolean, default=False)
    has_whatsapp_integration = db.Column(db.Boolean, default=False)
    has_stock_management = db.Column(db.Boolean, default=False)
    has_multi_units = db.Column(db.Boolean, default=False)
    has_custom_api = db.Column(db.Boolean, default=False)
    has_training = db.Column(db.Boolean, default=False)
    
    is_active = db.Column(db.Boolean, default=True)
    
    # Relacionamentos
    subscriptions = db.relationship('Subscription', backref='plan', lazy=True)
    
    def __repr__(self):
        return f'<Plan {self.name}>'

