import { ProductosTopCotizaciones } from "../../../types"
import { API_BASE } from "../../../utils/utils"

interface ListaTopProductosProps {
    topProductos : ProductosTopCotizaciones[]
}
export default function ListaTopProductos({topProductos} : ListaTopProductosProps) {

  if (topProductos.length <= 0 ) return <div className='text-center text-black/80 w-full justify-center items-center h-full flex'>No hay datos disponibles</div>

  return (
    <div className="w-full h-auto ">
        <ul className="list-none p-0 mt-6 sm:mt-12">
            {topProductos.map((item, index) => (
                <li key={index} className="p-2 flex justify-between items-center border-b border-gray-200 last:border-none">
                    <div className="inline-flex items-center space-x-3 sm:space-x-5">
                        <img src={`${API_BASE}${item.imagenPortada}`} 
                             alt={index.toString()} 
                             width={75} 
                             className="w-16 sm:w-[75px] p-2 shadow-sm rounded-xl"/>
                        <p className="text-sm sm:text-base">{item.nombre}</p>
                    </div>
                    <span className="text-lg sm:text-xl font-bold text-slate-900">{item.total_cantidad} pzas</span>
                </li>
            ))}
        </ul>
    </div>
  )
}
