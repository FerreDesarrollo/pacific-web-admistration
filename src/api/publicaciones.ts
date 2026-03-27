// src/api/distribuidores.ts
import axios from 'axios';
import { PublicacionType } from '../types';
import { API_BASE } from '../utils/utils';

const API_URL = API_BASE + '/api/publicaciones'; //cambiar url en producion

// Define la estructura de la respuesta de la API
interface ApiResponse {
    error: boolean;
    status: number;
    body: [];
}

//EXTRAER EL TOKEN ALMACENADO LOCAL 
const token = localStorage.getItem("token");


// POST METODO
export const postPublicacion = async (item : PublicacionType): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    const bodyParameters = {
        date : item.date,
        title : item.title,
        description : item.description,
        image : item.image
    };

    try {
        const response = await axios.post(API_URL,bodyParameters,config)
        return response.data
    } catch (error) {
        console.error('Error interno',error)
        throw error;
    }
}

//GET METODO 
export const getAllPublicaciones = async () => {
    try {
        const response = await axios.get(API_URL)
        return response.data
    } catch (error) {
        console.error('Error interno',error)
        throw error
    }
}

//get minimal metodo

export const getMinimalPublicaciones = async () => {
    try {
        const response = await axios.get(API_URL+"/get/minimal")
        return response.data
    } catch (error) {
        console.error('Error interno',error)
    }
}

// GET BY ID METODO 

export const getByIdPublicaciones = async (id : number) => {
    try {
        const response = await axios.get(API_URL+`/${id}`)
        return response.data.body
    } catch (error) {
        console.error('Error interno',error)
    }
}

// ACTULIZAR CON ID
export const updatePublicacion = async (item:PublicacionType) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    
    const bodyParameters = {
        id : item.id,
        date : item.date,
        title : item.title,
        description : item.description,
        image : item.image
    };
    try {
        const response = await axios.put(API_URL,bodyParameters,config)
        return response.data
    } catch (error) {
        console.error('Error interno',error)
    }
}

// METODO DELETE
export const deletePublicacion = async (id : number | undefined) => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    const bodyParameters = {
        id : id
    }
    try {
        const response = await axios.put(API_URL+"/delete/uno",bodyParameters,config) //igual a la url de la API CHECAR DOCUMENTACION
        return response.data
    } catch (error) {
        console.log('Error interno',error)
    }
}