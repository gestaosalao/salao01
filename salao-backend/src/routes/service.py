from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.service import Service
from src.models.saloon import Saloon
from decimal import Decimal

service_bp = Blueprint('service', __name__)

@service_bp.route('/saloons/<saloon_id>/services', methods=['GET'])
@jwt_required()
def get_services(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        services = Service.query.filter_by(saloon_id=saloon_id, is_active=True).all()
        
        return jsonify({
            'services': [service.to_dict() for service in services]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/saloons/<saloon_id>/services', methods=['POST'])
@jwt_required()
def create_service(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        data = request.get_json()
        
        # Validação dos dados
        if not data.get('name') or not data.get('price') or not data.get('duration_minutes'):
            return jsonify({'error': 'Nome, preço e duração são obrigatórios'}), 400
        
        try:
            price = Decimal(str(data['price']))
            duration_minutes = int(data['duration_minutes'])
        except (ValueError, TypeError):
            return jsonify({'error': 'Preço deve ser um número e duração deve ser um inteiro'}), 400
        
        if price < 0 or duration_minutes <= 0:
            return jsonify({'error': 'Preço deve ser positivo e duração deve ser maior que zero'}), 400
        
        # Criar novo serviço
        service = Service(
            name=data['name'],
            description=data.get('description'),
            price=price,
            duration_minutes=duration_minutes,
            saloon_id=saloon_id
        )
        service.save()
        
        return jsonify({
            'message': 'Serviço criado com sucesso',
            'service': service.to_dict()
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/saloons/<saloon_id>/services/<service_id>', methods=['GET'])
@jwt_required()
def get_service(saloon_id, service_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        service = Service.query.filter_by(id=service_id, saloon_id=saloon_id, is_active=True).first()
        if not service:
            return jsonify({'error': 'Serviço não encontrado'}), 404
        
        return jsonify({
            'service': service.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/saloons/<saloon_id>/services/<service_id>', methods=['PUT'])
@jwt_required()
def update_service(saloon_id, service_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        service = Service.query.filter_by(id=service_id, saloon_id=saloon_id, is_active=True).first()
        if not service:
            return jsonify({'error': 'Serviço não encontrado'}), 404
        
        data = request.get_json()
        
        # Atualizar dados
        if 'name' in data:
            service.name = data['name']
        if 'description' in data:
            service.description = data['description']
        if 'price' in data:
            try:
                price = Decimal(str(data['price']))
                if price < 0:
                    return jsonify({'error': 'Preço deve ser positivo'}), 400
                service.price = price
            except (ValueError, TypeError):
                return jsonify({'error': 'Preço deve ser um número válido'}), 400
        if 'duration_minutes' in data:
            try:
                duration_minutes = int(data['duration_minutes'])
                if duration_minutes <= 0:
                    return jsonify({'error': 'Duração deve ser maior que zero'}), 400
                service.duration_minutes = duration_minutes
            except (ValueError, TypeError):
                return jsonify({'error': 'Duração deve ser um número inteiro'}), 400
        
        service.save()
        
        return jsonify({
            'message': 'Serviço atualizado com sucesso',
            'service': service.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@service_bp.route('/saloons/<saloon_id>/services/<service_id>', methods=['DELETE'])
@jwt_required()
def delete_service(saloon_id, service_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        service = Service.query.filter_by(id=service_id, saloon_id=saloon_id, is_active=True).first()
        if not service:
            return jsonify({'error': 'Serviço não encontrado'}), 404
        
        # Soft delete
        service.is_active = False
        service.save()
        
        return jsonify({
            'message': 'Serviço excluído com sucesso'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

