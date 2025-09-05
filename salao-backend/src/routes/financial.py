from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.financial_transaction import FinancialTransaction
from src.models.saloon import Saloon
from datetime import datetime
from decimal import Decimal

financial_bp = Blueprint("financial", __name__)

@financial_bp.route("/saloons/<saloon_id>/financial-transactions", methods=["GET"])
@jwt_required()
def get_financial_transactions(saloon_id):
    try:
        current_user_id = get_jwt_identity()

        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({"error": "Salão não encontrado"}), 404

        # Filtros opcionais
        start_date = request.args.get("start_date")
        end_date = request.args.get("end_date")
        transaction_type = request.args.get("transaction_type")
        category = request.args.get("category")

        query = FinancialTransaction.query.filter_by(saloon_id=saloon_id)

        if start_date:
            try:
                start_date = datetime.strptime(start_date, "%Y-%m-%d")
                query = query.filter(FinancialTransaction.transaction_date >= start_date)
            except ValueError:
                return jsonify({"error": "Formato de data inicial inválido. Use YYYY-MM-DD"}), 400

        if end_date:
            try:
                end_date = datetime.strptime(end_date, "%Y-%m-%d")
                query = query.filter(FinancialTransaction.transaction_date <= end_date)
            except ValueError:
                return jsonify({"error": "Formato de data final inválido. Use YYYY-MM-DD"}), 400

        if transaction_type:
            query = query.filter(FinancialTransaction.transaction_type == transaction_type)

        if category:
            query = query.filter(FinancialTransaction.category == category)

        transactions = query.order_by(FinancialTransaction.transaction_date.desc()).all()

        return jsonify({
            "financial_transactions": [t.to_dict() for t in transactions]
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@financial_bp.route("/saloons/<saloon_id>/financial-transactions", methods=["POST"])
@jwt_required()
def create_financial_transaction(saloon_id):
    try:
        current_user_id = get_jwt_identity()

        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({"error": "Salão não encontrado"}), 404

        data = request.get_json()

        # Validação dos dados obrigatórios
        required_fields = ["amount", "transaction_type", "transaction_date"]
        for field in required_fields:
            if not data.get(field):
                return jsonify({"error": f"{field} é obrigatório"}), 400

        try:
            amount = Decimal(str(data["amount"]))
            if amount <= 0:
                return jsonify({"error": "Valor deve ser positivo"}), 400
        except (ValueError, TypeError):
            return jsonify({"error": "Valor deve ser um número válido"}), 400

        try:
            transaction_date = datetime.fromisoformat(data["transaction_date"].replace("Z", "+00:00"))
        except ValueError:
            return jsonify({"error": "Formato de data/hora inválido"}), 400

        # Criar nova transação
        transaction = FinancialTransaction(
            saloon_id=saloon_id,
            appointment_id=data.get("appointment_id"),
            amount=amount,
            transaction_type=data["transaction_type"],
            category=data.get("category"),
            description=data.get("description"),
            transaction_date=transaction_date,
            payment_method=data.get("payment_method")
        )
        transaction.save()

        return jsonify({
            "message": "Transação criada com sucesso",
            "financial_transaction": transaction.to_dict()
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@financial_bp.route("/saloons/<saloon_id>/financial-transactions/<transaction_id>", methods=["GET"])
@jwt_required()
def get_financial_transaction(saloon_id, transaction_id):
    try:
        current_user_id = get_jwt_identity()

        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({"error": "Salão não encontrado"}), 404

        transaction = FinancialTransaction.query.filter_by(id=transaction_id, saloon_id=saloon_id).first()
        if not transaction:
            return jsonify({"error": "Transação não encontrada"}), 404

        return jsonify({
            "financial_transaction": transaction.to_dict()
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@financial_bp.route("/saloons/<saloon_id>/financial-transactions/<transaction_id>", methods=["PUT"])
@jwt_required()
def update_financial_transaction(saloon_id, transaction_id):
    try:
        current_user_id = get_jwt_identity()

        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({"error": "Salão não encontrado"}), 404

        transaction = FinancialTransaction.query.filter_by(id=transaction_id, saloon_id=saloon_id).first()
        if not transaction:
            return jsonify({"error": "Transação não encontrada"}), 404

        data = request.get_json()

        # Atualizar dados
        if "amount" in data:
            try:
                amount = Decimal(str(data["amount"]))
                if amount <= 0:
                    return jsonify({"error": "Valor deve ser positivo"}), 400
                transaction.amount = amount
            except (ValueError, TypeError):
                return jsonify({"error": "Valor deve ser um número válido"}), 400
        if "transaction_type" in data:
            transaction.transaction_type = data["transaction_type"]
        if "category" in data:
            transaction.category = data["category"]
        if "description" in data:
            transaction.description = data["description"]
        if "transaction_date" in data:
            try:
                transaction.transaction_date = datetime.fromisoformat(data["transaction_date"].replace("Z", "+00:00"))
            except ValueError:
                return jsonify({"error": "Formato de data/hora inválido"}), 400
        if "payment_method" in data:
            transaction.payment_method = data["payment_method"]

        transaction.save()

        return jsonify({
            "message": "Transação atualizada com sucesso",
            "financial_transaction": transaction.to_dict()
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@financial_bp.route("/saloons/<saloon_id>/financial-transactions/<transaction_id>", methods=["DELETE"])
@jwt_required()
def delete_financial_transaction(saloon_id, transaction_id):
    try:
        current_user_id = get_jwt_identity()

        # Verificar se o salão pertence ao usuário
        saloon = Saloon.query.filter_by(id=saloon_id, user_id=current_user_id, is_active=True).first()
        if not saloon:
            return jsonify({"error": "Salão não encontrado"}), 404

        transaction = FinancialTransaction.query.filter_by(id=transaction_id, saloon_id=saloon_id).first()
        if not transaction:
            return jsonify({"error": "Transação não encontrada"}), 404

        db.session.delete(transaction)
        db.session.commit()

        return jsonify({
            "message": "Transação excluída com sucesso"
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

