interface ModalLoadingTablesProps {
    isLoading: boolean; // Prop para controlar la visibilidad del modal
  }
  

export default function ModalLoadingTables({isLoading}:ModalLoadingTablesProps) {
  if (!isLoading) return null; // Si no está cargando, no renderizar nada
  
  return (
    <div className='m-carga'>
    </div>
  )
}
