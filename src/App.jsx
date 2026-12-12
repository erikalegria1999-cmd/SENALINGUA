import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/PanelIstructor.css';
import GestionRoles from './panelInstructor/GestionRoles'
import AgregarUser from "./panelInstructor/AgregarUser";
import ActualizarUser from "./panelInstructor/ActualizarUser";
import Menu from './components/Menu';

function App() {

  return (
    <BrowserRouter>
      <Menu></Menu>
      <Routes>
        <Route path='/rol' element={<GestionRoles></GestionRoles>}></Route>
        <Route path="/nuevoUser" element={<AgregarUser></AgregarUser>} />
        <Route path="/actualizarUsuario/:id" element={<ActualizarUser></ActualizarUser>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
