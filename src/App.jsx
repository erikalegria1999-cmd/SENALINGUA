import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import GestionRoles from './panelInstructor/GestionRoles'


function App() {

  return (
     <BrowserRouter>
    <Routes>
      <Route path='/rol' element={<GestionRoles></GestionRoles>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
