import Swal from "sweetalert2";
import image from '../../public/login-page-img.png';
import ModalLoading from "../components/common/ModalLoading";
import { FaUser } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { MdLogin } from "react-icons/md";
import { useState } from "react";
import { errorAlert} from "../utils/utils";
import { AuthService } from "../api/services/AuthService";


export default function Login() {
    const [username,setUsername] = useState<string>("")
    const [password,setPassword] = useState<string>("")
    const [isLoading,setIsLoading] = useState(false)
    const authService = new AuthService()
  
    const fetchLogin = async () => {
      try {
        setIsLoading(true)
        //console.log("Consulta realizada con usuario : " + username + " contraseña: " + password);
        const response = await authService.postAuth({ username, password });
        if(response.error === true){
          errorAlert("Error" + response.body)
        }
        if (response.body) {
          const token = response.body;
          localStorage.setItem("token", token);
          Swal.fire({
            icon: "success",
            title: "Todo correcto",
            text: "Iniciando sesión!",
          }).then(() => {
            window.location.href = "/";
          });
        } else {
          errorAlert("Error: " + "Error interno");
          throw new Error("La respuesta de la API no tiene la estructura esperada");
        }
      } catch (error : any) {
        console.error("Error", error.response.data.body);
        errorAlert("Error: " + error.response.data.body);
      }finally{
        setIsLoading(false)
      }
    };
    

    const handdleLoginPress = () => {
        if(username && password){
          fetchLogin()
        }else{
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Ingrese todos los datos!",
            });
        }
    } 
    
  return (
    <section className="max-w-screen-lg mx-auto font-poppins h-auto">
      <div className="flex flex-col md:flex-row w-full mt-16 md:mt-32 mb-16 md:mb-32">
        {/* Imagen */}
        <div className="w-full md:w-[60%] h-64 md:h-auto shadow bg-appBase-black shadow-appBase-dark rounded-t-md md:rounded-l-md md:rounded-tr-none overflow-hidden">
          <img src={image} alt="Login" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out" />
        </div>

        {/* Formulario */}
        <div className="w-full md:w-[40%] shadow-md p-8 md:p-16 rounded-b-md md:rounded-r-md md:rounded-bl-none bg-white">
          
          <form onKeyDown={(e) => {if(e.key === "Enter"){handdleLoginPress()}}}>
            <h1 className="text-3xl md:text-4xl font-bold text-center animate-fade-in">Iniciar Sesión</h1>

            <div className="mt-8 md:mt-16 animate-fade-in-up">
              <div className="flex text-lg md:text-xl font-bold items-center">
                <label className="mr-2">Usuario</label>
                <FaUser className="text-sm" />
              </div>
              <input type="text" 
                  className="w-full border p-3 md:p-4 rounded-md mt-2 md:mt-4 focus:ring-2 focus:ring-appBase-600 focus:outline-none transition-all duration-300" 
                  value={username}
                  onChange={(e) => {setUsername(e.target.value)}}/>
            </div>

            {/* Campo de Contraseña */}
            <div className="mt-8 md:mt-16 animate-fade-in-up animate-delay-200">
              <div className="flex text-lg md:text-xl font-bold items-center">
                <label className="mr-2">Contraseña</label>
                <RiLockPasswordFill className="text-sm" />
              </div>
              <input type="password" 
                  className="w-full border p-3 md:p-4 rounded-md mt-2 md:mt-4 focus:ring-2 focus:ring-appBase-600 focus:outline-none transition-all duration-300" 
                  value={password}
                  onChange={(e)=>{setPassword(e.target.value)}}/>
            </div>

            <div className="mt-8 md:mt-16 w-full 
                      bg-appBase-600 p-3 md:p-4 text-white font-bold rounded-md text-center 
                      hover:bg-appBase-900 transition-all duration-300 ease-in-out text-lg md:text-xl 
                      flex items-center animate-fade-in-up animate-delay-400 select-none cursor-pointer"
                  onClick={handdleLoginPress}>
              <p className="flex-1">Iniciar Sesión</p>
              <MdLogin />
            </div>
          
          </form>


        </div>
      </div>
      <ModalLoading isLoading={isLoading}/>
    </section>
  );
}