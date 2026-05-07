import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

import Convidados from "./pages/Convidados";
import ConvidadoForm from "./pages/ConvidadoForm";

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route 
        path="/"
        element={<Navigate to="/convidados" />}
        />
        <Route
        path="/convidados"
        element={<Convidados />}
        />
        <Route
        path="/convidados/novo"
        element={<ConvidadoForm/>}
        />
        <Route
        path="/convidados/edit/:id"
        element={<ConvidadoForm/>}
        />
        <Route
        path="*"
        element={<Navigate to="/convidados"/>}
        />
      </Routes>
      
    </BrowserRouter>
  );
}

export default App;