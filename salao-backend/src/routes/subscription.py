from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from src.models.base import db
from src.models.subscription import Subscription
from src.models.user import User
from src.models.plan import Plan
from datetime import datetime

subscription_bp = Blueprint("subscription", __name__)

@subscription_bp.route("/subscriptions", methods=["GET"])
@jwt_required()
def get_subscriptions():
    try:
        current_user_id = get_jwt_identity()
        subscriptions = Subscription.query.filter_by(user_id=current_user_id).all()
        
        subscriptions_data = []
        for sub in subscriptions:
            sub_dict = sub.to_dict()
            sub_dict["plan"] = sub.plan.to_dict() if sub.plan else None
            subscriptions_data.append(sub_dict)

        return jsonify({"subscriptions": subscriptions_data}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@subscription_bp.route("/subscriptions", methods=["POST"])
@jwt_required()
def create_subscription():
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()

        if not data.get("plan_id") or not data.get("start_date"):
            return jsonify({"error": "ID do plano e data de início são obrigatórios"}), 400

        user = User.query.get(current_user_id)
        if not user:
            return jsonify({"error": "Usuário não encontrado"}), 404

        plan = Plan.query.filter_by(id=data["plan_id"], is_active=True).first()
        if not plan:
            return jsonify({"error": "Plano não encontrado ou inativo"}), 404

        try:
            start_date = datetime.fromisoformat(data["start_date"].replace("Z", "+00:00"))
        except ValueError:
            return jsonify({"error": "Formato de data/hora inválido para start_date"}), 400

        # Verificar se o usuário já tem uma assinatura ativa para este plano
        existing_active_sub = Subscription.query.filter_by(
            user_id=current_user_id,
            plan_id=data["plan_id"],
            status="active"
        ).first()
        if existing_active_sub:
            return jsonify({"error": "Usuário já possui uma assinatura ativa para este plano"}), 400

        subscription = Subscription(
            user_id=current_user_id,
            plan_id=data["plan_id"],
            start_date=start_date,
            end_date=None, # Pode ser definido depois ou baseado na duração do plano
            status="active"
        )
        subscription.save()

        sub_dict = subscription.to_dict()
        sub_dict["plan"] = plan.to_dict()

        return jsonify({"message": "Assinatura criada com sucesso", "subscription": sub_dict}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@subscription_bp.route("/subscriptions/<subscription_id>", methods=["GET"])
@jwt_required()
def get_subscription(subscription_id):
    try:
        current_user_id = get_jwt_identity()
        subscription = Subscription.query.filter_by(id=subscription_id, user_id=current_user_id).first()

        if not subscription:
            return jsonify({"error": "Assinatura não encontrada"}), 404
        
        sub_dict = subscription.to_dict()
        sub_dict["plan"] = subscription.plan.to_dict() if subscription.plan else None

        return jsonify({"subscription": sub_dict}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@subscription_bp.route("/subscriptions/<subscription_id>", methods=["PUT"])
@jwt_required()
def update_subscription(subscription_id):
    try:
        current_user_id = get_jwt_identity()
        subscription = Subscription.query.filter_by(id=subscription_id, user_id=current_user_id).first()

        if not subscription:
            return jsonify({"error": "Assinatura não encontrada"}), 404

        data = request.get_json()

        if "plan_id" in data:
            plan = Plan.query.filter_by(id=data["plan_id"], is_active=True).first()
            if not plan:
                return jsonify({"error": "Plano não encontrado ou inativo"}), 404
            subscription.plan_id = data["plan_id"]
        
        if "start_date" in data:
            try:
                subscription.start_date = datetime.fromisoformat(data["start_date"].replace("Z", "+00:00"))
            except ValueError:
                return jsonify({"error": "Formato de data/hora inválido para start_date"}), 400

        if "end_date" in data:
            if data["end_date"] is None:
                subscription.end_date = None
            else:
                try:
                    subscription.end_date = datetime.fromisoformat(data["end_date"].replace("Z", "+00:00"))
                except ValueError:
                    return jsonify({"error": "Formato de data/hora inválido para end_date"}), 400

        if "status" in data:
            valid_statuses = ["active", "cancelled", "expired"]
            if data["status"] not in valid_statuses:
                return jsonify({"error": f"Status deve ser um dos: {', '.join(valid_statuses)}"}), 400
            subscription.status = data["status"]

        subscription.save()

        sub_dict = subscription.to_dict()
        sub_dict["plan"] = subscription.plan.to_dict() if subscription.plan else None

        return jsonify({"message": "Assinatura atualizada com sucesso", "subscription": sub_dict}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@subscription_bp.route("/subscriptions/<subscription_id>", methods=["DELETE"])
@jwt_required()
def delete_subscription(subscription_id):
    try:
        current_user_id = get_jwt_identity()
        subscription = Subscription.query.filter_by(id=subscription_id, user_id=current_user_id).first()

        if not subscription:
            return jsonify({"error": "Assinatura não encontrada"}), 404

        db.session.delete(subscription)
        db.session.commit()

        return jsonify({"message": "Assinatura excluída com sucesso"}), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

