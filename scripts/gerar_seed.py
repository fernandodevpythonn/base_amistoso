from faker import Faker

fake = Faker("pt_BR")

def gerar_sql(qtd_convidados:int):
    sql = "-- seed sendo gerado\n"
    
    linha_dados = []

    for i in range(1,qtd_convidados+1):
        id = i
        nome = fake.name_nonbinary()
        cpf = fake.cpf()
        telefone = fake.phone_number()
        email = fake.email()
        data = fake.date_time()
        linha_dados.append(f"""(
        {id},
        '{nome}',
        '{cpf}',
        '{telefone}',
        '{email}',
        '{data}'              
        )""")
    sql += """INSERT INTO convidado (idconvidado,nome,cpf,telefone,email,data)
    VALUES 
    """+",\n".join(linha_dados)+";\n"
    return sql

if __name__ == "__main__":
    while True:
        qtd = int(input("quantos convidados deseja inserir? "))
        break
    sql = gerar_sql(qtd)

    with open("seed.sql","w",encoding="utf-8") as f:
        f.write(sql)