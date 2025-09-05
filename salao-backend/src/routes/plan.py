from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.plan import Plan
from decimal import Decimal

plan_bp = Blueprint("plan", __name__)

@plan_bp.route("/plans", methods=["GET"])
def get_plans():
    try:
        plans = Plan.query.filter_by(is_active=True).all()
        return jsonify({"plans": [plan.to_dict() for plan in plans]}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@plan_bp.route("/plans", methods=["POST"])
@jwt_required()
def create_plan():
    try:
        # Apenas administradores podem criar planos (futura implementação de roles)
        # Por enquanto, qualquer usuário autenticado pode criar, para fins de teste
        
        data = request.get_json()
        required_fields = ["name", "price_monthly"]
        for field in required_fields:
            if not data.get(field):
                return jsonify({"error": f"{field} é obrigatório"}), 400

        try:
            price_monthly = Decimal(str(data["price_monthly"]))
            if price_monthly < 0:
                return jsonify({"error": "Preço mensal deve ser positivo"}), 400
        except (ValueError, TypeError):
            return jsonify({"error": "Preço mensal deve ser um número válido"}), 400

        plan = Plan(
            name=data["name"],
            description=data.get("description"),
            price_monthly=price_monthly,
            max_professionals=data.get("max_professionals"),
            max_appointments=data.get("max_appointments"),
            max_clients=data.get("max_clients"),
            has_priority_support=data.get("has_priority_support", False),
            has_advanced_reports=data.get("has_advanced_reports", False),
            has_whatsapp_integration=data.get("has_whatsapp_integration", False),
            has_stock_management=data.get("has_stock_management", False),
            has_multi_units=data.get("has_multi_units", False),
            has_custom_api=data.get("has_custom_api", False),
            has_training=data.get("has_training", False)
        )
        plan.save()

        return jsonify({"message": "Plano criado com sucesso", "plan": plan.to_dict()}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@plan_bp.route("/plans/<plan_id>", methods=["GET"])
def get_plan(plan_id):
    try:
        plan = Plan.query.filter_by(id=plan_id, is_active=True).first()
        if not plan:
            return jsonify({"error": "Plano não encontrado"}), 404
        return jsonify({"plan": plan.to_dict()}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@plan_bp.route("/plans/<plan_id>", methods=["PUT"])
@jwt_required()
def update_plan(plan_id):
    try:
        plan = Plan.query.filter_by(id=plan_id, is_active=True).first()
        if not plan:
            return jsonify({"error": "Plano não encontrado"}), 404

        data = request.get_json()

        if "name" in data:
            plan.name = data["name"]
        if "description" in data:
            plan.description = data["description"]
        if "price_monthly" in data:
            try:
                price_monthly = Decimal(str(data["price_monthly"]))
                if price_monthly < 0:
                    return jsonify({"error": "Preço mensal deve ser positivo"}), 400
                plan.price_monthly = price_monthly
            except (ValueError, TypeError):
                return jsonify({"error": "Preço mensal deve ser um número válido"}), 400
        if "max_professionals" in data:
            plan.max_professionals = data["max_professionals"]
        if "max_appointments" in data:
            plan.max_appointments = data["max_appointments"]
        if "max_clients" in data:
            plan.max_clients = data["max_clients"]
        if "has_priority_support" in data:
            plan.has_priority_support = data["has_priority_support"]
        if "has_advanced_reports" in data:
            plan.has_advanced_reports = data["has_advanced_reports"]
        if "has_whatsapp_integration" in data:
            plan.has_whatsapp_integration = data["has_whatsapp_integration"]
        if "has_stock_management" in data:
            plan.has_stock_management = data["has_stock_management"]
        if "has_multi_units" in data:
            plan.has_multi_units = data["has_multi_units"]
        if "has_custom_api" in data:
            plan.has_custom_api = data["has_custom_api"]
        if "has_training" in data:
            plan.has_training = data["has_training"]
        if "is_active" in data:
            plan.is_active = data["is_active"]

        plan.save()

        return jsonify({"message": "Plano atualizado com sucesso", "plan": plan.to_dict()}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@plan_bp.route("/plans/<plan_id>", methods=["DELETE"])
@jwt_required()
def delete_plan(plan_id):
    try:
        plan = Plan.query.filter_by(id=plan_id, is_active=True).first()
        if not plan:
            return jsonify({"error": "Plano não encontrado"}), 404

        plan.is_active = False # Soft delete
        plan.save()

        return jsonify({"message": "Plano excluído com sucesso"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

