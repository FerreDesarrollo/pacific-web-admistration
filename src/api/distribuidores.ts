// src/api/distribuidores.ts
import axios from 'axios';
import { DistribuidoresType} from '../types';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/distribuidores';

// Define la estructura de la respuesta de la API
interface ApiResponse {
    error: boolean;
    status: number;
    body: DistribuidoresType[];
}
interface ApiResponseData {
    error: boolean;
    status: number;
    body: {
        message : string
        data : DistribuidoresType
    }
}
//EXTRAER EL TOKEN ALMACENADO LOCAL 
const token = localStorage.getItem("token");

// METDO GET

export const getAllDistribuidores = async (): Promise<ApiResponse>  => {
    try {
        const response = await axios.get(API_URL);
        return response.data
    } catch (error) {
        console.error("Error interno",error)
        throw error;
    }
}

// METODO POST 

export const addDistribuidores = async (item : Omit<DistribuidoresType, "id">): Promise<ApiResponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        ...item,
        estado : item.estado.name ? item.estado.name : item.estado,
        pais : item.pais.name ? item.pais.name : item.pais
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

export const deleteDistribuidores = async (id : number | undefined): Promise<ApiResponse> => {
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

export const updateDistibuidores = async (item : DistribuidoresType): Promise<ApiResponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        ...item,
        estado : item.estado.name ? item.estado.name : item.estado,
        pais : item.pais.name ? item.pais.name : item.pais
    };
    try {
        const response = await axios.put(API_URL,bodyParameters,config);
        return response.data    
    } catch (error) {
        console.error("Error interno",error)
        throw error;
    }
}
