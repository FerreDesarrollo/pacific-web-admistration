import { useNavigate } from "react-router-dom";

export default function Error404() {
    const navigate = useNavigate();

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-appBase-300 to-appBase-700">
        <div className="text-center">
          <h1 className="text-9xl font-bold text-white animate-bounce">404</h1>
          <p className="text-4xl font-medium text-white mt-4">Página no encontrada</p>
          <p className="text-xl text-white mt-2">Lo sentimos, la página que estás buscando no existe.</p>
          <a
            onClick={() => {navigate("/")}} 
            className=" select-none cursor-pointer mt-8 inline-block px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:bg-blue-50 transition duration-300"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    );
  }