import { Navigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import { JSX } from "react";

const isTokenValid = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const decoded: { exp: number } = jwtDecode(token);
    return decoded.exp * 1000 > Date.now(); // Verifica si el token aún no ha expirado
  } catch (error) {
    return false; // Si hay un error al decodificar, el token no es válido
  }
};

const AuthGuard = ({ children }: { children: JSX.Element }) => {
  if (!isTokenValid()) {
    localStorage.removeItem("token"); // Elimina el token si está expirado
    return <Navigate to="/login" replace />; // Redirige al login
  }

  return children;
};

export default AuthGuard;
