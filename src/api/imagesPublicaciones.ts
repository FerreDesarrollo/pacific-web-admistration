import axios from 'axios';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/'; // Cambiar URL en producción

// Define la estructura de la respuesta de la API
interface ApiResponse {
    error: boolean;
    status: number;
    body: any; 
}


const token = localStorage.getItem("token");

export const uploadImage = async (file: File, data: any , endpoint : string): Promise<ApiResponse> => {
    const config = {
        headers: { 
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
        }
    };

    const formData = new FormData();
    formData.append("imagen", file);
    Object.keys(data).forEach(key => formData.append(key, data[key]));
    
    try {
        const response = await axios.post(`${API_URL + endpoint}/upload`, formData, config);
        return response.data;
    } catch (error) {
        console.error('Error al subir la imagen', error);
        throw error;
    }
};

export const deleteImage = async (imageUrl: String | null, endpoint : string): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        // Extrae solo el nombre del archivo de la URL
        const filename = imageUrl && imageUrl.split('/').pop(); // Esto devuelve "1740174199795.jpg"
        const response = await axios.delete(`${API_URL+endpoint}/delete/${filename}`, config);
        return response.data;
    } catch (error) {
        console.error('Error al eliminar la imagen', error);
        throw error;
    }
};

// PUT: Actualizar una imagen
export const updateImage = async (imageUrl: string | undefined, file: File, data: any, endpoint:string): Promise<ApiResponse> => {
    const config = {
        headers: { 
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data" // Importante para subir archivos
        }
    };

    const formData = new FormData();
    formData.append("imagen", file); // Asegúrate de que el nombre coincida con el esperado en el backend
    Object.keys(data).forEach(key => formData.append(key, data[key])); // Agrega otros datos si es necesario
    const filename = imageUrl && imageUrl.split('/').pop(); // Esto devuelve "1740174199795.jpg"

    try {
        const response = await axios.put(`${API_URL+endpoint}/update/${filename}`, formData, config);
        return response.data;
    } catch (error) {
        console.error('Error al actualizar la imagen', error);
        throw error;
    }
};