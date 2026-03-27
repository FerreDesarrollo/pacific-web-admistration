import axios from 'axios';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/estadisticas';

interface ApiResponseTotal {
    error: boolean;
    status: number;
    body: {
        mensaje: string;
        data: {
            [key: string]: number;
        };
    };
}

interface ApiResponseStats {
    error: boolean;
    status: number;
    body: {
        mensaje: string;
        data: any[];
    };
}

// GET totales
export const getTotalesEstadisticas = async (): Promise<ApiResponseTotal> => {
    try {
        const response = await axios.get(`${API_URL}/totales`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// GET cotizaciones semanales
export const getCotizacionesSemanal = async (): Promise<ApiResponseStats> => {
    try {
        const response = await axios.get(`${API_URL}/cotizaciones/semanal`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

export const getCotizacionesSemanaAnterior = async (): Promise<ApiResponseStats> => {
    try {
        const response = await axios.get(`${API_URL}/cotizaciones/anteriorSemana`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}


// GET cotizaciones mensuales
export const getCotizacionesMensual = async (): Promise<ApiResponseStats> => {
    try {
        const response = await axios.get(`${API_URL}/cotizaciones/mensual`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// GET totales por categoría
export const getTotalPorCategoria = async (): Promise<ApiResponseStats> => {
    try {
        const response = await axios.get(`${API_URL}/cotizaciones/totalesCategoria`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

export const getTopProductos = async (): Promise<ApiResponseStats> => {
    try {
        const response = await axios.get(`${API_URL}/cotizaciones/topProductos`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

export const getCotizacionesPorEstado = async (): Promise<ApiResponseTotal> => {
    try {
        const response = await axios.get(`${API_URL}/cotizaciones/porEstado`);
        return response.data;
    } catch (error) {
        console.error("Error interno",error);
        throw error;
    }
}
