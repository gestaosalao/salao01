from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.client import Client
from src.models.saloon import Saloon
from datetime import datetime

client_bp = Blueprint('client', __name__)

@client_bp.route('/saloons/<saloon_id>/clients', methods=['GET'])
@jwt_required()
def get_clients(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        clients = Client.query.filter_by(saloon_id=saloon_id, is_active=True).all()
        
        return jsonify({
            'clients': [client.to_dict() for client in clients]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@client_bp.route('/saloons/<saloon_id>/clients', methods=['POST'])
@jwt_required()
def create_client(saloon_id):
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
        
        # Verificar se o email já existe no salão
        existing_client = Client.query.filter_by(email=data['email'], saloon_id=saloon_id, is_active=True).first()
        if existing_client:
            return jsonify({'error': 'Email já cadastrado neste salão'}), 400
        
        # Converter data de nascimento se fornecida
        birth_date = None
        if data.get('birth_date'):
            try:
                birth_date = datetime.strptime(data['birth_date'], '%Y-%m-%d').date()
            except ValueError:
                return jsonify({'error': 'Formato de data inválido. Use YYYY-MM-DD'}), 400
        
        # Criar novo cliente
        client = Client(
            name=data['name'],
            email=data['email'],
            phone=data.get('phone'),
            birth_date=birth_date,
            notes=data.get('notes'),
            saloon_id=saloon_id
        )
        client.save()
        
        return jsonify({
            'message': 'Cliente criado com sucesso',
            'client': client.to_dict()
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@client_bp.route('/saloons/<saloon_id>/clients/<client_id>', methods=['GET'])
@jwt_required()
def get_client(saloon_id, client_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        client = Client.query.filter_by(id=client_id, saloon_id=saloon_id, is_active=True).first()
        if not client:
            return jsonify({'error': 'Cliente não encontrado'}), 404
        
        return jsonify({
            'client': client.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@client_bp.route('/saloons/<saloon_id>/clients/<client_id>', methods=['PUT'])
@jwt_required()
def update_client(saloon_id, client_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        client = Client.query.filter_by(id=client_id, saloon_id=saloon_id, is_active=True).first()
        if not client:
            return jsonify({'error': 'Cliente não encontrado'}), 404
        
        data = request.get_json()
        
        # Atualizar dados
        if 'name' in data:
            client.name = data['name']
        if 'email' in data:
            # Verificar se o novo email já existe (exceto para o próprio cliente)
            existing_client = Client.query.filter_by(email=data['email'], saloon_id=saloon_id, is_active=True).filter(Client.id != client_id).first()
            if existing_client:
                return jsonify({'error': 'Email já cadastrado neste salão'}), 400
            client.email = data['email']
        if 'phone' in data:
            client.phone = data['phone']
        if 'birth_date' in data:
            if data['birth_date']:
                try:
                    client.birth_date = datetime.strptime(data['birth_date'], '%Y-%m-%d').date()
                except ValueError:
                    return jsonify({'error': 'Formato de data inválido. Use YYYY-MM-DD'}), 400
            else:
                client.birth_date = None
        if 'notes' in data:
            client.notes = data['notes']
        
        client.save()
        
        return jsonify({
            'message': 'Cliente atualizado com sucesso',
            'client': client.to_dict()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@client_bp.route('/saloons/<saloon_id>/clients/<client_id>', methods=['DELETE'])
@jwt_required()
def delete_client(saloon_id, client_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        client = Client.query.filter_by(id=client_id, saloon_id=saloon_id, is_active=True).first()
        if not client:
            return jsonify({'error': 'Cliente não encontrado'}), 404
        
        # Soft delete
        client.is_active = False
        client.save()
        
        return jsonify({
            'message': 'Cliente excluído com sucesso'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

