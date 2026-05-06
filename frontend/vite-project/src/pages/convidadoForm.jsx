import { useEffect,useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../service/api";

import "./ConvidadosForm.css";

export default function convidadoForm(){
    const navigate = useNavigate();
    const {id} = useParams();

    const [Form, setForm] = useState({
        nome: "",
        cpf: "",
        telefone: "",
        email: "",
        data: ""
    });

    useEffect(()=>{
        if (id) carregarconvidado();
    }, [id]);

    async function carregarconvidado(){
        try{
            const res = await API.Convidado.get(`/convidados/${id}`);
            defForm(res.data);
        } catch (err) {
            console.log(err);
        }
    }

    function validateForm(){
        const errors = [];

        if (!Form.nome) errors.push("Nome");
        if (!Form.telefone) errors.push("telefone");
        if (!Form.cpf) errors.push("cpf");
        if (!Form.email) errors.push("email");
        if (!Form.data) errors.push("data")

        if (errors.length > 0){
            alert("preencha os campos obrigatórios: \n\n" + errors.join("\n"));
            return false;
        }
        return true;
    }
    async function handleSubmit(){
        try{
            if (!validateForm()) return;
            if (id){
                await API.Convidado.put(`convidados/${id}`, Form);
            }else{
                await API.Convidado.post("/convidados", Form);
            }
            navigate("/convidados");
        }catch(err){
            console.log(err);
            alert("erro ao salvar o convidado")
        }
    }
    return (
        <div className="form-convidado">
          <label>Nome:</label>
          <input
            value={Form.nome}
            onChange={(e)=>
                defForm({ ...Form, numero_mesa: e.target.value})
            }
          />
          <label>tipo de convidado:</label>
          <select
            value={Form.tipo_convidado}
            onChange={(e)=>
                def
            }
          >

          </select>
        </div>
    )
}