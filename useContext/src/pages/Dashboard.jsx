import React from "react";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import '../App.css'

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logOut } = useAuth();

    const handleLogout = () => {
        if(logOut()) {
            navigate("/");
        }
    }



    return(
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1 className="dashboard-title">¡Bienvenido al dashboard!</h1>
                <p className="dashboard-user">
                    Hola, <span>{user || "Usuario logueado" }</span>
                </p>
                <button className="dashboard-button" onClick={handleLogout}>
                    Cerrar Sesion

                </button>
            </div>
        </div>
    )
};

export default Dashboard;