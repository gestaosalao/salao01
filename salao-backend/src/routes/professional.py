from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.professional import Professional
from src.models.saloon import Saloon
from decimal import Decimal

professional_bp = Blueprint('professional', __name__)

@professional_bp.route('/saloons/<saloon_id>/professionals', methods=['GET'])
@jwt_required()
def get_professionals(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        professionals = Professional.query.filter_by(saloon_id=saloon_id, is_active=True).all()
        
        return jsonify({
            'professionals': [professional.to_dict() for professional in professionals]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@professional_bp.route('/saloons/<saloon_id>/professionals', methods=['POST'])
@jwt_required()
def create_professional(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        data = request.get_json()
        
        # Validação dos dados
        if not data.get('name') or not data.get('email'):
            return jsonify({'error': 'Nome e email são obrigatórios'}), 400
        
        # Verificar se o email já existe
        existing_professional = Professional.query.filter_by(email=data['email'], is_active=True).first()
        if existing_professional:
            return jsonify({'error': 'Email já cadastrado'}), 400
        
        # Validar comissão se fornecida
        commission_percentage = Decimal('0.0')
        if data.get('commission_percentage'):
            try:
                commission_percentage = Decimal(str(data['commission_percentage']))
                if commission_percentage < 0 or commission_percentage > 100:
                    return jsonify({'error': 'Percentual de comissão deve estar entre 0 e 100'}), 400
            except (ValueError, TypeError):
                return jsonify({'error': 'Percentual de comissão deve ser um número válido'}), 400
        
        # Criar novo profissional
        professional = Professional(
            name=data['name'],
            email=data['email'],
            phone=data.get('phone'),
            commission_percentage=commission_percentage,
            saloon_id=saloon_id
        )
        professional.save()
        
        return jsonify({
            'message': 'Profissional criado com sucesso',
            'professional': professional.to_dict()
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@professional_bp.route('/saloons/<saloon_id>/professionals/<professional_id>', methods=['GET'])
@jwt_required()
def get_professional(saloon_id, professional_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        professional = Professional.query.filter_by(id=professional_id, saloon_id=saloon_id, is_active=True).first()
        if not professional:
            return jsonify({'error': 'Profissional não encontrado'}), 404
        
        return jsonify({
            'professional': professional.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@professional_bp.route('/saloons/<saloon_id>/professionals/<professional_id>', methods=['PUT'])
@jwt_required()
def update_professional(saloon_id, professional_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        professional = Professional.query.filter_by(id=professional_id, saloon_id=saloon_id, is_active=True).first()
        if not professional:
            return jsonify({'error': 'Profissional não encontrado'}), 404
        
        data = request.get_json()
        
        # Atualizar dados
        if 'name' in data:
            professional.name = data['name']
        if 'email' in data:
            # Verificar se o novo email já existe (exceto para o próprio profissional)
            existing_professional = Professional.query.filter_by(email=data['email'], is_active=True).filter(Professional.id != professional_id).first()
            if existing_professional:
                return jsonify({'error': 'Email já cadastrado'}), 400
            professional.email = data['email']
        if 'phone' in data:
            professional.phone = data['phone']
        if 'commission_percentage' in data:
            try:
                commission_percentage = Decimal(str(data['commission_percentage']))
                if commission_percentage < 0 or commission_percentage > 100:
                    return jsonify({'error': 'Percentual de comissão deve estar entre 0 e 100'}), 400
                professional.commission_percentage = commission_percentage
            except (ValueError, TypeError):
                return jsonify({'error': 'Percentual de comissão deve ser um número válido'}), 400
        
        professional.save()
        
        return jsonify({
            'message': 'Profissional atualizado com sucesso',
            'professional': professional.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@professional_bp.route('/saloons/<saloon_id>/professionals/<professional_id>', methods=['DELETE'])
@jwt_required()
def delete_professional(saloon_id, professional_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        professional = Professional.query.filter_by(id=professional_id, saloon_id=saloon_id, is_active=True).first()
        if not professional:
            return jsonify({'error': 'Profissional não encontrado'}), 404
        
        # Soft delete
        professional.is_active = False
        professional.save()
        
        return jsonify({
            'message': 'Profissional excluído com sucesso'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

