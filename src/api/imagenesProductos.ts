import axios from 'axios';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/images/productos';

interface ApiResponse {
    error: boolean;
    status: number;
    body: {
        message : string
        data : {
            imagenP : string,
            imagenP2 : string,
            imagenC : string,
        }
    };
}
 interface dataRecord {
    imagenP : File | false,
    imagenP2 : File | false,
    imagenC : File | false
    subcarpeta : string
}



const token = localStorage.getItem("token");

export const uploadImageProducto = async (data : dataRecord): Promise<ApiResponse> => {
    const config = {
        headers: { 
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
        }
    };

    try {
        const response = await axios.post(`${API_URL}/upload`, data , config);
        return response.data;
    } catch (error) {
        console.error('Error al subir la imagen', error);
        throw error;
    }
};

export const updateImageProducto = async (data : dataRecord): Promise<ApiResponse> => {
    const config = {
        headers: { 
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
        }
    };
    try {
        const response = await axios.put(`${API_URL}/update`, data , config);
        return response.data;
    } catch (error) {
        console.error('Error al subir la imagen', error);
        throw error;
    }
};

// DELETE: Eliminar una imagen
export const deleteImageProductos = async (subcarpeta : string): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        const response = await axios.delete(`${API_URL}/delete/${subcarpeta}`, config);
        return response.data;
    } catch (error) {
        console.error('Error al eliminar la imagen', error);
        throw error;
    }
};