from .database import get_connection


def listar_convidados():
    conexao = get_connection()
    cursor = conexao.cursor(dictionary=True)
    cursor.execute("SELECT * FROM convidado")
    dados = cursor.fetchall()
    conexao.close()
    cursor.close()
    return dados

def listar_convidado_por_id(idconvidado):
    conexao = get_connection()
    cursor = conexao.cursor()
    cursor.execute("SELECT * FROM convidado WHERE idconvidado=%s",(idconvidado,))
    convidado = cursor.fetchone()
    cursor.close()
    conexao.close()
    return convidado

def criar_convidado(dados):
    conexao = get_connection()
    cursor = conexao.cursor()
    query = """INSERT INTO convidado
      (nome,cpf,telefone,email,data)
      VALUES (%s,%s,%s,%s,%s)"""
    cursor.execute(query, (
        dados['nome'], dados['cpf'], dados['telefone'], dados['email'], dados['data']
    ))
    conexao.commit()
    idconvidado = cursor.lastrowid
    cursor.close()
    conexao.close()
    return idconvidado

def atualizar_convidado(idconvidado,dados):
    conexao = get_connection()
    cursor = conexao.cursor()
    query = """
       UPDATE convidado
        SET nome=%s,
           cpf=%s,
           telefone=%s,
           email=%s,
           data=%s
        WHERE idconvidado=%s
    """
    cursor.execute(query, (
        dados["nome"],
        dados["cpf"],
        dados["telefone"],
        dados["email"],
        dados["data"],
        idconvidado
    ))
    conexao.commit()
    cursor.close()
    conexao.close()

def deletar_convidado(idconvidado):
    conexao = get_connection()
    cursor = conexao.cursor()
    cursor.execute("DELETE FROM convidado WHERE idconvidado=%s",(idconvidado,))
    conexao.commit()
    cursor.close()
    conexao.close()