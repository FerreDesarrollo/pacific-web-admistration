import axios from 'axios';
import { ProductosType } from '../types';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/productos'; // Cambiar URL en producción

interface ApiResponseUpload {
    error: boolean;
    status: number;
    body: {
        message : string
        data : ProductosType
    };
}

// EXTRAER EL TOKEN ALMACENADO LOCAL
const token = localStorage.getItem("token");

// POST MÉTODO

export const addProducto = async (item: ProductosType): Promise<ApiResponseUpload> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    const bodyParameters = {
        ...item,
        tecnologias : item.tecnologias ? item.tecnologias.join(";") : ''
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
export const getAllProductos = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error interno', error);
        throw error;
    }
};

// GET BY ID MÉTODO
export const getByIdProducto = async (id: number) => {
    try {
        const response = await axios.get(`${API_URL}/${id}`);
        return response.data.body;
    } catch (error) {
        console.error('Error interno', error);
    }
};

// ACTUALIZAR CON ID
export const updateProducto = async (item: ProductosType) : Promise<ApiResponseUpload> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        ...item,
        tecnologias : item.tecnologias ? item.tecnologias.join(";") : '',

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
export const deleteProducto = async (id: number | undefined) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    try {
        const response = await axios.put(`${API_URL}/delete`, { id }, config);
        return response.data;
    } catch (error) {
        console.error('Error interno', error);
    }
};
