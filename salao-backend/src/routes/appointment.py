from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.appointment import Appointment
from src.models.saloon import Saloon
from src.models.client import Client
from src.models.professional import Professional
from src.models.service import Service
from datetime import datetime
from decimal import Decimal

appointment_bp = Blueprint('appointment', __name__)

@appointment_bp.route('/saloons/<saloon_id>/appointments', methods=['GET'])
@jwt_required()
def get_appointments(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        # Filtros opcionais
        start_date = request.args.get('start_date')
        end_date = request.args.get('end_date')
        status = request.args.get('status')
        professional_id = request.args.get('professional_id')
        
        query = Appointment.query.filter_by(saloon_id=saloon_id)
        
        if start_date:
            try:
                start_date = datetime.strptime(start_date, '%Y-%m-%d')
                query = query.filter(Appointment.start_time >= start_date)
            except ValueError:
                return jsonify({'error': 'Formato de data inicial inválido. Use YYYY-MM-DD'}), 400
        
        if end_date:
            try:
                end_date = datetime.strptime(end_date, '%Y-%m-%d')
                query = query.filter(Appointment.start_time <= end_date)
            except ValueError:
                return jsonify({'error': 'Formato de data final inválido. Use YYYY-MM-DD'}), 400
        
        if status:
            query = query.filter(Appointment.status == status)
        
        if professional_id:
            query = query.filter(Appointment.professional_id == professional_id)
        
        appointments = query.order_by(Appointment.start_time.desc()).all()
        
        # Incluir dados relacionados
        appointments_data = []
        for appointment in appointments:
            appointment_dict = appointment.to_dict()
            appointment_dict['client'] = appointment.client.to_dict() if appointment.client else None
            appointment_dict['professional'] = appointment.professional.to_dict() if appointment.professional else None
            appointment_dict['service'] = appointment.service.to_dict() if appointment.service else None
            appointments_data.append(appointment_dict)
        
        return jsonify({
            'appointments': appointments_data
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@appointment_bp.route('/saloons/<saloon_id>/appointments', methods=['POST'])
@jwt_required()
def create_appointment(saloon_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        data = request.get_json()
        
        # Validação dos dados obrigatórios
        required_fields = ['client_id', 'professional_id', 'service_id', 'start_time', 'price']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} é obrigatório'}), 400
        
        # Validar se cliente, profissional e serviço pertencem ao salão
        client = Client.query.filter_by(id=data['client_id'], saloon_id=saloon_id, is_active=True).first()
        if not client:
            return jsonify({'error': 'Cliente não encontrado neste salão'}), 404
        
        professional = Professional.query.filter_by(id=data['professional_id'], saloon_id=saloon_id, is_active=True).first()
        if not professional:
            return jsonify({'error': 'Profissional não encontrado neste salão'}), 404
        
        service = Service.query.filter_by(id=data['service_id'], saloon_id=saloon_id, is_active=True).first()
        if not service:
            return jsonify({'error': 'Serviço não encontrado neste salão'}), 404
        
        # Validar data/hora
        try:
            start_time = datetime.fromisoformat(data['start_time'].replace('Z', '+00:00'))
        except ValueError:
            return jsonify({'error': 'Formato de data/hora inválido'}), 400
        
        # Calcular hora de término baseada na duração do serviço
        from datetime import timedelta
        end_time = start_time + timedelta(minutes=service.duration_minutes)
        
        # Validar preço
        try:
            price = Decimal(str(data['price']))
            if price < 0:
                return jsonify({'error': 'Preço deve ser positivo'}), 400
        except (ValueError, TypeError):
            return jsonify({'error': 'Preço deve ser um número válido'}), 400
        
        # Verificar conflitos de horário para o profissional
        conflicting_appointment = Appointment.query.filter(
            Appointment.professional_id == data['professional_id'],
            Appointment.status.in_(['scheduled', 'confirmed']),
            Appointment.start_time < end_time,
            Appointment.end_time > start_time
        ).first()
        
        if conflicting_appointment:
            return jsonify({'error': 'Profissional já possui agendamento neste horário'}), 400
        
        # Criar novo agendamento
        appointment = Appointment(
            client_id=data['client_id'],
            professional_id=data['professional_id'],
            service_id=data['service_id'],
            saloon_id=saloon_id,
            start_time=start_time,
            end_time=end_time,
            price=price,
            notes=data.get('notes')
        )
        appointment.save()
        
        # Retornar com dados relacionados
        appointment_dict = appointment.to_dict()
        appointment_dict['client'] = client.to_dict()
        appointment_dict['professional'] = professional.to_dict()
        appointment_dict['service'] = service.to_dict()
        
        return jsonify({
            'message': 'Agendamento criado com sucesso',
            'appointment': appointment_dict
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@appointment_bp.route('/saloons/<saloon_id>/appointments/<appointment_id>', methods=['GET'])
@jwt_required()
def get_appointment(saloon_id, appointment_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        appointment = Appointment.query.filter_by(id=appointment_id, saloon_id=saloon_id).first()
        if not appointment:
            return jsonify({'error': 'Agendamento não encontrado'}), 404
        
        # Incluir dados relacionados
        appointment_dict = appointment.to_dict()
        appointment_dict['client'] = appointment.client.to_dict() if appointment.client else None
        appointment_dict['professional'] = appointment.professional.to_dict() if appointment.professional else None
        appointment_dict['service'] = appointment.service.to_dict() if appointment.service else None
        
        return jsonify({
            'appointment': appointment_dict
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@appointment_bp.route('/saloons/<saloon_id>/appointments/<appointment_id>', methods=['PUT'])
@jwt_required()
def update_appointment(saloon_id, appointment_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        appointment = Appointment.query.filter_by(id=appointment_id, saloon_id=saloon_id).first()
        if not appointment:
            return jsonify({'error': 'Agendamento não encontrado'}), 404
        
        data = request.get_json()
        
        # Atualizar status
        if 'status' in data:
            valid_statuses = ['scheduled', 'confirmed', 'completed', 'cancelled']
            if data['status'] not in valid_statuses:
                return jsonify({'error': f'Status deve ser um dos: {", ".join(valid_statuses)}'}), 400
            appointment.status = data['status']
        
        # Atualizar notas
        if 'notes' in data:
            appointment.notes = data['notes']
        
        # Atualizar preço
        if 'price' in data:
            try:
                price = Decimal(str(data['price']))
                if price < 0:
                    return jsonify({'error': 'Preço deve ser positivo'}), 400
                appointment.price = price
            except (ValueError, TypeError):
                return jsonify({'error': 'Preço deve ser um número válido'}), 400
        
        appointment.save()
        
        # Retornar com dados relacionados
        appointment_dict = appointment.to_dict()
        appointment_dict['client'] = appointment.client.to_dict() if appointment.client else None
        appointment_dict['professional'] = appointment.professional.to_dict() if appointment.professional else None
        appointment_dict['service'] = appointment.service.to_dict() if appointment.service else None
        
        return jsonify({
            'message': 'Agendamento atualizado com sucesso',
            'appointment': appointment_dict
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@appointment_bp.route('/saloons/<saloon_id>/appointments/<appointment_id>', methods=['DELETE'])
@jwt_required()
def delete_appointment(saloon_id, appointment_id):
    try:
        current_user_id = get_jwt_identity()
        
        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({'error': 'Salão não encontrado'}), 404
        
        appointment = Appointment.query.filter_by(id=appointment_id, saloon_id=saloon_id).first()
        if not appointment:
            return jsonify({'error': 'Agendamento não encontrado'}), 404
        
        # Cancelar agendamento ao invés de deletar
        appointment.status = 'cancelled'
        appointment.save()
        
        return jsonify({
            'message': 'Agendamento cancelado com sucesso'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

