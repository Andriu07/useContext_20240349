import './App.css';
import { AuthProvider } from './context/authContext';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Information from "./pages/Informacion"
import Dashboard from './pages/dashboard';
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />}/>
            <Route element={<PrivateRoute/>}>
             <Route path="/dashboard" element={<Dashboard/>}/>
             </Route>
              <Route path="/informacion" element={<Information/>}/>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
