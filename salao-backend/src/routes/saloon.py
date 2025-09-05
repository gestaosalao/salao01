from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.user import User
from src.models.saloon import Saloon

saloon_bp = Blueprint('saloon', __name__)

@saloon_bp.route('/saloons', methods=['GET'])
@jwt_required()
def get_saloons():
    try:
        current_user_id = get_jwt_identity()
        saloons = Saloon.query.filter_by(user_id=current_user_id, is_active=True).all()
        
        return jsonify({
            'saloons': [saloon.to_dict() for saloon in saloons]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@saloon_bp.route('/saloons', methods=['POST'])
@jwt_required()
def create_saloon():
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validação dos dados
        if not data.get('name'):
            return jsonify({'error': 'Nome do salão é obrigatório'}), 400
        
        # Criar novo salão
        saloon = Saloon(
            name=data['name'],
            address=data.get('address'),
            phone=data.get('phone'),
            email=data.get('email'),
            user_id=current_user_id
        )
        saloon.save()
        
        return jsonify({
            'message': 'Salão criado com sucesso',
            'saloon': saloon.to_dict()
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@saloon_bp.route('/saloons/<saloon_id>', methods=['GET'])
@jwt_required()
def get_saloon(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        return jsonify({
            'saloon': saloon.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@saloon_bp.route('/saloons/<saloon_id>', methods=['PUT'])
@jwt_required()
def update_saloon(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        data = request.get_json()
        
        # Atualizar dados
        if 'name' in data:
            saloon.name = data['name']
        if 'address' in data:
            saloon.address = data['address']
        if 'phone' in data:
            saloon.phone = data['phone']
        if 'email' in data:
            saloon.email = data['email']
        
        saloon.save()
        
        return jsonify({
            'message': 'Salão atualizado com sucesso',
            'saloon': saloon.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@saloon_bp.route('/saloons/<saloon_id>', methods=['DELETE'])
@jwt_required()
def delete_saloon(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        # Soft delete
        saloon.is_active = False
        saloon.save()
        
        return jsonify({
            'message': 'Salão excluído com sucesso'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

