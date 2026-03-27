import axios from 'axios';
import { ConsumiblesType} from '../types';
import { API_BASE, errorAlert } from '../utils/utils';

const API_URL = API_BASE + '/api/consumibles'; // Cambiar URL en producción

// Define la estructura de la respuesta de la API
interface ApiResponse {
    error: boolean;
    status: number;
    body: [];
}

// EXTRAER EL TOKEN ALMACENADO LOCAL
const token = localStorage.getItem("token");

// POST MÉTODO

export const addConsumible = async (item: ConsumiblesType): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    const bodyParameters = {
        ...item,
    };
    try {
        const response = await axios.post(API_URL, bodyParameters, config);
        return response.data;
    } catch (error) {
        console.error('Error interno', error);
        throw error;
    }
};

// GET MÉTODO
export const getAllConsumibles = async (): Promise<ApiResponse> => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error interno', error);
        throw error;
    }
};

// GET BY ID MÉTODO
export const getByIdConsumible = async (id: number): Promise<ApiResponse> => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data.body;
    } catch (error) {
        console.error('Error interno', error);
        throw error;
    }
};

//GET PRODUCTOS COMPATIBLE METODO
export const getConsumibleByProducto = async (codigo_producto: string): Promise<ApiResponse> => {
    try {
        const response = await axios.get(`${API_URL}/get/byProducto/${codigo_producto}`);
        return response.data;
    } catch (error) {
        errorAlert('Error interno: '+ error);
        throw error;
    }
}

// ACTUALIZAR CON ID
export const updateConsumible = async (item: ConsumiblesType): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        ...item,
    };
    
    try {
        const response = await axios.put(API_URL, bodyParameters, config);
        return response.data;
    } catch (error) {
        console.error('Error interno', error);
        throw error
    }
};

// MÉTODO DELETE
export const deleteConsumible = async (id: number | undefined): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    try {
        const response = await axios.put(`${API_URL}/delete`, { id }, config);
        return response.data;
    } catch (error) {
        console.error('Error interno', error);
        throw error
    }
};
