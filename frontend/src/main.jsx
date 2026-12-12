import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter,Routes,Route} from "react-router-dom"

import ProtectedRoutes from "./components/ProtectedRoutes.jsx"

import './index.css'
import App from './pages/App.jsx'
import Login from "./pages/Login.jsx"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}></Route>
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard/:id" element={<App/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
