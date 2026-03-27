interface DoubleButtonProps {
    labelCancel?: string;
    labelSubmit?: string;
    onCancel?: () => void;
    onSubmit?: () => void;
    showCancelButton?: boolean;
    type?: 'submit' | 'button';
    loading ?: boolean;
}
export default function DoubleButton({
    labelCancel = "Cancelar",
    labelSubmit = "Guardar",
    onCancel,
    onSubmit,
    showCancelButton = true,
    type = 'button',
    loading = false
}: DoubleButtonProps) {
    const classAdditional = showCancelButton ? "": "w-[15%]";
    
    // Clase condicional para manejar el estado de deshabilitado/carga
    const submitButtonClass = `
        px-6 py-2.5 font-semibold transition-colors duration-200 rounded-lg text-white 
        shadow-md focus:outline-none focus:ring-2 focus:ring-appBase-300
        ${loading 
            ? 'bg-appBase-400 cursor-not-allowed' // Estilo para loading/disabled
            : 'bg-appBase-600 hover:bg-appBase-700 cursor-pointer hover:shadow-lg'
        }
        ${classAdditional}
    `;

    return (
        <div className='flex justify-end w-full gap-3 mt-8'>
            {showCancelButton && (
                <input
                    type="button"
                    value={labelCancel}
                    onClick={onCancel}
                    // Opcional: Deshabilitar el botón de cancelar también durante la carga
                    disabled={loading} 
                    className={`px-5 py-2.5 font-semibold transition-colors duration-200
                        text-gray-600 bg-transparent hover:bg-gray-100 rounded-lg cursor-pointer
                        focus:outline-none focus:ring-2 focus:ring-appBase-300
                        ${loading ? 'cursor-not-allowed opacity-70 hover:bg-transparent' : ''}`}
                />
            )}
            <button // Cambiado de <input> a <button> para anidar el spinner y el texto
                type={type}
                onClick={onSubmit}
                disabled={loading} // Deshabilita el botón
                className={submitButtonClass}
            >
                {loading && (
                    <span className="flex items-center justify-center">
                        {/* Animación de Spinner simple (necesita estilos CSS para 'animate-spin') */}
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
                             xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" 
                                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                            </path>
                        </svg>
                        Cargando...
                    </span>
                )}
                {!loading && labelSubmit}
            </button>
        </div>
    )
}