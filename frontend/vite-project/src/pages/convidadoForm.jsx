import { useEffect,useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../service/api";


export default function convidadoForm(){
    const navigate = useNavigate()
    const {id} = useParams()

    const [Form, defForm] = useState({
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
            const res = await API.Convidado.get(`/convidados/${id}`)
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

            if(id){
                await API.Convidado.put(`/convidados/${id}`, Form);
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
            onChange={(e)=> defForm({ ...Form, nome: e.target.value})}
          />
          <label>cpf:</label>
          <input
          value={Form.cpf}
          onChange={(e)=>
            defForm({ ...Form, cpf: e.target.value})
          }
          />
          <label>email:</label>
          <input
          value={Form.email}
          onChange={(e)=> defForm({ ...Form, email: e.target.value})}
          />
          <label>telefone:</label>
          <input
          value={Form.telefone}
          onChange={(e)=> defForm({ ...Form, telefone: e.target.value})}
          />
          <label>data:</label>
          <input
          value={Form.data}
          onChange={(e)=> defForm({ ...Form, data: e.target.value})}
          />
          <button onClick={handleSubmit}>
             {id ? "atualizar" : "criar"}
          </button>
        </div>
    );
}