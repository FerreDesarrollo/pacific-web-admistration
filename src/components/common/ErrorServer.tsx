import { Button } from 'primereact/button';
import { IoIosRefresh } from "react-icons/io";

interface ErrorServerProps {
    onRetry?: () => void;
    message?: string;
}

export default function ErrorServer({ 
    onRetry,
    message = "Lo sentimos, ha ocurrido un error al procesar su solicitud."} : ErrorServerProps) 
{
    return (
        <div className="w-full min-h-screen">
            <div className="p-6 bg-white w-full h-full rounded-xl shadow-sm mt-24 sm:mt-0">
                <h2 className="text-xl font-bold mb-3 mt-4">Error de Servidor</h2>
                <p className="text-gray-600 mb-4">{message}</p>
                {onRetry && (
                    <Button 
                        label="Reintentar" 
                        icon=<IoIosRefresh className='mr-2'/> 
                        onClick={onRetry}
                        severity="info"
                        className='bg-orange-400 p-2 text-white hover:bg-orange-500 transition-all duration-300 ease-in-out'
                    />
                )}
            </div>
        </div>
    );
};


