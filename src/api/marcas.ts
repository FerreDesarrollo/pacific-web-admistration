// src/api/distribuidores.ts
import axios from 'axios';
import { MarcasType} from '../types';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/marcas'; //cambiar url en producion

// Define la estructura de la respuesta de la API
interface ApiResponse {
    error: boolean;
    status: number;
    body: MarcasType[];
}

export interface ApiResponseStringType {
    name : string
    categorias : string
    categorias_consumibles : string
}

interface ApiResponseString {
    error: boolean;
    status: number;
    body: ApiResponseStringType[];
}


interface ApiReponseData {
    error : boolean;
    status : number;
    body : {
        message : string;
        data : MarcasType
    }
}



//EXTRAER EL TOKEN ALMACENADO LOCAL 
const token = localStorage.getItem("token");


// POST METODO
export const addMarcas = async (item : MarcasType , image?: string): Promise<ApiReponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    const bodyParameters = {
        ...item,
        image : image ? image : item.image,
        categorias : item.categorias && item.categorias.join(";"),
        categorias_consumibles : item.categorias && item.categorias_consumibles.join(";")
    };

    try {
        const response = await axios.post(API_URL,bodyParameters,config)
        return response.data
    } catch (error) {
        console.error('Error interno',error)
        throw error;
    }
}

// GET METODO

export const getAllMarcas = async (): Promise<ApiResponse> => {
    try {
        const response = await axios.get(API_URL)
        return response.data
    } catch (error) {
        console.error("Error interno " , error)
        throw error
    }
}

// GET NAME METODO

export const getNameMarcas = async (): Promise<ApiResponseString> => {
    try {
        const response = await axios.get(API_URL+"/get/name")
        return response.data
    } catch (error) {
        console.error("Error interno " , error)
        throw error
    }
}

// DELETE METODO 
export const deleteMarcas = async (id : number | undefined): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    const bodyParameters = {
        id : id
    };

    try {
        const response = await axios.put(API_URL+"/delete",bodyParameters,config)
        return response.data
    } catch (error) {
        console.error('Error interno',error)
        throw error;
    }
}

// PUT METODO
export const updateMarcas = async (item : MarcasType): Promise<ApiReponseData> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    const bodyParameters = {
        ...item,
        categorias : item.categorias && item.categorias.join(";"),
        categorias_consumibles : item.categorias && item.categorias_consumibles.join(";")
    };

    try {
        const response = await axios.put(API_URL,bodyParameters,config)
        return response.data
    } catch (error) {
        console.error('Error interno',error)
        throw error;
    }
}
