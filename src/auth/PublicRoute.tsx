import { Navigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import { JSX } from "react";

const isTokenValid = () => {
  const token = localStorage.getItem("token");
  if (!token) return false;

  try {
    const decoded: { exp: number } = jwtDecode(token);
    return decoded.exp * 1000 > Date.now();
  } catch (error) {
    return false;
  }
};

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  return isTokenValid() ? <Navigate to="/" replace /> : children;
};



export default PublicRoute;
