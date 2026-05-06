import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

import Convidados from "./pages/Convidados";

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;