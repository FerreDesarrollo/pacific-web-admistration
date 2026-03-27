import axios from 'axios';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/cotizaciones';

interface ApiResponseStats {
    error: boolean;
    status: number;
    body: {
        mensaje: string;
        data: any[];
    };
}


export const getCotizacionesDia = async (): Promise<ApiResponseStats> => {
    try {
        const response = await axios.get(`${API_URL}/get/dia`);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}