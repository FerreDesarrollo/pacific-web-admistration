import { Paginator } from 'primereact/paginator';
import { useState } from 'react';

interface ListaCotizacionesEstadosProps {
    data: { [key: string]: number } | null
}

export default function ListaCotizacionesEstados({data} : ListaCotizacionesEstadosProps) {
    const [first, setFirst] = useState<number>(0);
    const itemsPerPage = 10;

    if (data === null) return <div>No hay datos disponibles</div>

    const dataArray = Object.entries(data);
    const currentItems = dataArray.slice(first, first + itemsPerPage);

    return (
        <div>
            <ul className="list-none p-0 space-y-3 mt-8">
                {currentItems.map(([estado, cantidad], index) => (
                    <li 
                        key={index}
                        className="transform transition-all duration-200 hover:scale-102 hover:shadow-md"
                    >
                        <div className="bg-gradient-to-r from-white to-gray-50 rounded-lg p-4 border border-gray-100">
                            <div className="grid grid-cols-1 sm:grid-cols-2 items-center">
                                <span className="text-gray-700 font-medium flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                    {estado}
                                </span>
                                <span className="justify-self-end text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">
                                    {cantidad} 
                                    <span className="text-sm ml-1 text-gray-600">
                                        cotización{cantidad !== 1 ? 'es' : ''}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            <div className="mt-6 pt-4">
                <Paginator 
                    first={first}
                    rows={itemsPerPage}
                    totalRecords={dataArray.length}
                    onPageChange={(e) => setFirst(e.first)}
                />
            </div>
        </div>
    )
}
