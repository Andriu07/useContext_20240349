import React from "react";
import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/authContext";

const PrivateRoute = () =>{
    const { isLoggedin } = useAuth();

    //si el usuario no esta autenticado, redirige a la pagina de inicio
    return isLoggedin ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoute;