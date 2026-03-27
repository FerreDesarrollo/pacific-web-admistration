import PastelChart from "../../common/PastelChart"
import BarChart from "../../common/BarChart"
import { useGetEstadisticas } from "../../../hooks/useGetEstadisticas"
import { Dropdown } from 'primereact/dropdown';
import { useEffect, useState } from 'react';
import ListaTopProductos from "./ListaTopProductos";
import TablaCotizaciones from "./TablaCotizaciones";
import ErrorServer from "../../common/ErrorServer";
import ComponenteCarga from "../../common/ComponenteCarga";
import { GraficaDataType } from "../../../types";
import { Button } from "primereact/button";
import { IoIosRefresh } from "react-icons/io";
import ListaCotizacionesEstados from "./ListaCotizacionesEstados";
import imagenDecorativa from "../../../../public/imagenDecorativa.png"

export default function ResumenComponent() {
    const { totales, 
            cotizacionesSemanal,
            cotizacionesSemanaAnterior, 
            cotizacionesMensual, 
            totalPorCategoria,
            topProductos , 
            cotizacionesPorEstado,
            cotizacionesDia, 
            loading, 
            error, 
            refetch 
    } = useGetEstadisticas();
    const [datagraficaSelected, setDatagraficaSelected] = useState('semanal');
    const [graficaData, setGraficaData] = useState<GraficaDataType[]>([]);
    const tiempoOptions = [
        { label: 'Semana actual', value: 'semanal' },
        { label: 'Semana anterior', value: 'anteriorSemana' },
        { label: 'Último mes', value: 'mensual' },
    ];

    useEffect(() => {
        switch (datagraficaSelected) {
            case 'semanal': 
                setGraficaData(cotizacionesSemanal);
                break;
            case 'mensual': 
                setGraficaData(cotizacionesMensual);
                break;

            case 'anteriorSemana':
                setGraficaData(cotizacionesSemanaAnterior);
                break;
            default:
                setGraficaData(cotizacionesSemanal);
                break;
        }
    },[datagraficaSelected, cotizacionesSemanal, cotizacionesMensual, cotizacionesSemanaAnterior])


    if (loading) return <ComponenteCarga/>;
    if (error) return <div className="w-full min-h-screen"><ErrorServer onRetry={refetch} message={error.message}/></div> ;

    const dataCards = [
        {
            title: 'Total de Productos',
            value: totales?.productos || 0,
        },
        {
            title: 'Total de Cotizaciones',
            value: totales?.cotizaciones || 0,
        },
        {
            title: 'Total de Distribuidores',
            value: totales?.distribuidores || 0,
        },
        {
            title: 'Total de consumibles',
            value: totales?.consumibles || 0,
        }
    ];

    return (
        <section className="mb-32 max-w-full md:mt-0 mt-28">

            <div className="p-2 h-16 w-36 mb-8 justify-self-end text-lg">
                <Button
                    onClick={refetch}
                    label="Recargar" 
                    icon={<IoIosRefresh className="mr-1"/>} 
                    className="h-full w-full border p-2 bg-appBase-700 text-white"/>
            </div>
                
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 w-full">
            { dataCards.map((item, index) => (
                <div 
                className="bg-white rounded-xl shadow-md overflow-hidden"
                key={index}
                >
                <div className="p-6 h-full flex flex-col">
                    <div className="flex-1">
                    <h3 className="text-lg font-medium text-gray-500">{item.title}</h3>
                    <p className="mt-2 text-3xl font-bold text-gray-900">{item.value}</p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-400">Porcentaje de meta</span>
                        <div className="h-2 w-16 bg-blue-100 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-blue-500 rounded-full" 
                            style={{ width: `${Math.min(100, (item.value / 100) * 100)}%` }}
                        ></div>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            ))}
            </div>

            <div className="mt-12 flex lg:space-x-5 lg:flex-row flex-col w-full">
                <div className="lg:w-3/4 bg-white p-6 rounded-xl shadow-md">
                    <div className="w-ful flex lg:flex-row lg:items-center lg:justify-between lg:space-y-0 flex-col space-y-3 mb-12">
                        <h1 className="text-2xl font-bold">Resumen de Cotizaciones</h1>
                        <Dropdown
                            value={datagraficaSelected}
                            options={tiempoOptions}
                            onChange={(e) => setDatagraficaSelected(e.value)}
                            className="w-48 border"
                        />
                    </div>
                    <BarChart data={graficaData}/>
                </div>
                <div className="w-full lg:w-1/4 bg-white p-6 rounded-xl shadow-md mt-16 lg:mt-0">
                    <h1 className="text-2xl text-center font-bold mb-12">Productos cotizados por categoría</h1>
                    <PastelChart data={totalPorCategoria}/>
                </div>

            </div>

            <div className="mt-12 flex lg:space-x-5 lg:flex-row flex-col w-full">
                <div className="lg:w-2/3 bg-white p-6 rounded-xl shadow-md">
                    <TablaCotizaciones data={cotizacionesDia}/>
                </div>
                <div className="lg:w-1/3 bg-white p-6 rounded-xl shadow-md mt-16 lg:mt-0">
                    <h1 className="text-xl sm:text-2xl font-bold">Top productos mas solicitados</h1>
                    <ListaTopProductos topProductos={topProductos}/>
                </div>
            </div>

            <div className="mt-12 w-full flex lg:space-x-5 lg:flex-row flex-col min-h-[500px]">
                <div className="lg:w-1/3  bg-white rounded-xl shadow-md relative overflow-hidden">
                    <img 
                        src={imagenDecorativa} 
                        alt="Imagen decorativa" 
                        className="w-full h-full object-cover scale-100 rounded-xl object-center"
                        style={{
                            objectPosition: '80% 50%' 
                        }}
                    />
                </div>

                <div className="lg:w-2/3 p-6 rounded-xl shadow-md bg-white">
                    <h2 className="text-2xl font-bold">Cotizaciones por estado</h2>
                    <ListaCotizacionesEstados data={cotizacionesPorEstado}/>                      
                </div>
            </div>

        </section>
    )
}
