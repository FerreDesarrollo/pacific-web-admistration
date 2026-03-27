import { useState, useEffect } from 'react';
import { 
    getTotalesEstadisticas, 
    getCotizacionesSemanal, 
    getCotizacionesMensual,
    getTotalPorCategoria, 
    getTopProductos,
    getCotizacionesSemanaAnterior,
    getCotizacionesPorEstado
} from '../api/estadisticas';
import { CotizacionType, GraficaDataType, GraficaPastelDataType, ProductosTopCotizaciones } from '../types';
import { getCotizacionesDia } from '../api/cotizaciones';

interface EstadisticasData {
    totales: { [key: string]: number } | null;
    cotizacionesSemanal: GraficaDataType[] ;
    cotizacionesSemanaAnterior: GraficaDataType[] ;
    cotizacionesMensual: GraficaDataType[] ;
    totalPorCategoria: GraficaPastelDataType[];
    topProductos : ProductosTopCotizaciones[] ;
    cotizacionesDia : CotizacionType[];
    cotizacionesPorEstado: { [key: string]: number } | null;
    loading: boolean;
    error: Error | null;
}

export const useGetEstadisticas = () => {
    const [data, setData] = useState<EstadisticasData>({
        totales: null,
        cotizacionesSemanal: [] as GraficaDataType[],
        cotizacionesSemanaAnterior : [] as GraficaDataType[],
        cotizacionesMensual: [] as GraficaDataType[],
        totalPorCategoria: [] as GraficaPastelDataType[],
        topProductos: [] as ProductosTopCotizaciones[] ,
        cotizacionesDia : [] as CotizacionType[],
        cotizacionesPorEstado: null,
        loading: true,
        error: null
    });

    const fetchAllData = async () => {
        try {
            setData(prev => ({ ...prev, loading: true, error: null }));

            const [totalesRes, semanalRes, semanaAnteriorRes, mensualRes, categoriaRes , productosRes , diaRes, estadosRes ] = await Promise.all([
                getTotalesEstadisticas(),
                getCotizacionesSemanal(),
                getCotizacionesSemanaAnterior(),
                getCotizacionesMensual(),
                getTotalPorCategoria(),
                getTopProductos(),
                getCotizacionesDia(),
                getCotizacionesPorEstado()
            ]);

            setData({
                totales: totalesRes.body.data,
                cotizacionesSemanal: semanalRes.body.data,
                cotizacionesSemanaAnterior: semanaAnteriorRes.body.data,
                cotizacionesMensual: mensualRes.body.data,
                totalPorCategoria: categoriaRes.body.data,
                topProductos : productosRes.body.data,
                cotizacionesDia : diaRes.body.data,
                cotizacionesPorEstado: estadosRes.body.data,
                loading: false,
                error: null
            });
        } catch (error) {
            setData(prev => ({
                ...prev,
                loading: false,
                error: error as Error
            }));
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    const refetch = () => {
        fetchAllData();
    };

    return {
        ...data,
        refetch
    };
};
