// src/api/distribuidores.ts
import axios from 'axios';
import { CentrosServicioType } from '../types';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/centros_servicios'; //cambiar endpoint en producion

// Define la estructura de la respuesta de la API
interface ApiResponse {
    error: boolean;
    status: number;
    body: [];
}
interface ApiResponseData {
    error: boolean;
    status: number;
    body: {
        message : string
        data : CentrosServicioType
    }
}
//EXTRAER EL TOKEN ALMACENADO LOCAL 
const token = localStorage.getItem("token");

// METDO GET

export const getAllCentrosServicios = async (): Promise<ApiResponse>  => {
    try {
        const response = await axios.get(API_URL);
        return response.data
    } catch (error) {
        console.error("Error interno",error)
        throw error;
    }
}

// METODO POST 

export const addCentrosServicios = async (item : Omit<CentrosServicioType, "id">): Promise<ApiResponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        ...item,
        pais : item.pais.name ? item.pais.name : item.pais,
        estado : item.estado.name ? item.estado.name : item.estado
    };
    try {
        const response = await axios.post(API_URL,bodyParameters,config);
        return response.data    
    } catch (error) {
        console.error("Error interno",error)
        throw error;
    }
}

// METODO DELETE

export const deleteCentrosServicios = async (id : number | undefined): Promise<ApiResponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        id : id
    };
    try {
        const response = await axios.put(API_URL+"/delete",bodyParameters,config);
        return response.data    
    } catch (error) {
        console.error("Error interno",error)
        throw error;
    }
}

// METODO EDIT (PUT)

export const updateCentrosServicios = async (item : CentrosServicioType): Promise<ApiResponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        ...item,
        pais : item.pais.name ? item.pais.name : item.pais,
        estado : item.estado.name ? item.estado.name : item.estado
    };
    try {
        const response = await axios.put(API_URL,bodyParameters,config);
        return response.data    
    } catch (error) {
        console.error("Error interno",error)
        throw error;
    }
}
