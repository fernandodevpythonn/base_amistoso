from .services import listar_convidado_por_id,listar_convidados,criar_convidado,atualizar_convidado,deletar_convidado
from flask import Blueprint, request, jsonify

main = Blueprint("main", __name__)

@main.route("/convidados", methods=["GET"])
def listar_convidados_rota():
    convidados = listar_convidados()
    return jsonify(convidados),200

@main.route("/convidados/<int:idconvidado>", methods=["GET"])
def listar_convidado_porid_rota(idconvidado):
    convidado = listar_convidado_por_id(idconvidado)
    return jsonify(convidado),200

@main.route("/convidados", methods=["POST"])
def criar_convidado_rota():
    dados = request.get_json()
    idconvidado = criar_convidado(dados)
    return jsonify({"messagem":"convidado criado", "id":idconvidado}),201

@main.route("/convidados/<int:idconvidado>", methods=["PUT"])
def editar_convidado_rota(idconvidado):
    dados = request.get_json()
    atualizar_convidado(idconvidado,dados)
    return jsonify({"message":"convidado atualizado"}), 200

@main.route("/convidados/<int:idconvidado>", methods=["DELETE"])
def deletar_convidado_rota(idconvidado):
    deletar_convidado(idconvidado)
    return jsonify({"message":"convidado removido"}), 200