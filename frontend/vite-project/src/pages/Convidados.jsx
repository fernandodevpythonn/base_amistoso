import { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom";
import {API} from "../service/api";

import "./Convidados.css";

export default function Convidados(){
  const navigate = useNavigate();
  const [Convidados, defconvidados] = useState([]);
  const [carregar, defcarregar] = useState(true);
  useEffect(()=>{
    carregarConvidados();
  }, []);

  async function carregarConvidados(){
    try {
        const res = await API.Convidado.get("/convidados");
        defconvidados(res.data);
    }catch (err){
        console.log(err);
    }finally{
        defcarregar(false);
    }
  }

  async function handleDelete(id){
    if (!confirm("excluir convidado?")) return;

    try {
        await API.Convidado.delete(`/convidados/${id}`);
        defconvidados(prev => prev.filter(g => g.idconvidado !== id));
    }catch (err){
        console.log(err);
    }
  }

  return (
     <div className="container-convidados">
       <h1 className="titulo-convidados">
        convidados ({Convidados.length})
       </h1>
       <div className="top-acoes">
         <button
          className="novo-botao-convidado"
          onClick={()=>navigate("/convidados/novo")}
         >
          novo convidado
         </button>
       </div>
       {carregar && <p>carregando...</p>}
       <div className="lista-convidados">
        {Convidados.map((g) => (
          <div className="cartao-convidado" key={g.idconvidado}>
             <div className="nome-convidado">
               {g.nome}
             </div>
          
           <p className="texto-convidado">{g.email}</p>
           <p className="texto-convidado-data">{g.data}</p>
           <button onClick={()=>
            navigate(`/convidados/edit/${g.idconvidado}`)
           }>
            editar
           </button>
           <button onClick={()=>handleDelete(g.idconvidado)}>
            excluir
           </button>
          </div>
        ))}
       </div>
     </div>
  );
}