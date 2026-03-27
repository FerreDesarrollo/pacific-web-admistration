import axios from "axios";
import { API_BASE } from "../utils/utils";
import { ArchivosType } from "../types";

interface ApiResponse {
    error: boolean;
    status: number;
    body: { message : string , data : ArchivosType};
}
interface ApiResponseData {
    error: boolean;
    status: number;
    body: ArchivosType[];
}

interface TutorialForm {
    id ?: number,
    codigo_producto : string,
    url_archivo : string,
}

const API_URL = API_BASE + "/api/tutoriales";
const token = localStorage.getItem("token");

// METODO GET
export const getAllTutoriales = async (): Promise<ApiResponseData> => {
    try {
        const response = await axios.get(API_URL+"/getAll");
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO POST
export const addTutoriales = async (item : TutorialForm): Promise<ApiResponse> => {

    const bodyData = {
        ...item
    }

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        const response = await axios.post(API_URL+"/", bodyData, config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO DELETE 
export const deleteTutorial = async (id: number): Promise<ApiResponse> => {
    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };
    try {
        const response = await axios.delete(API_URL+"/delete/"+id, config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO PUT
export const updateTutorial = async (id: number, item : TutorialForm): Promise<ApiResponse> => {
    
    const bodyData = {
        ...item
    }

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        const response = await axios.put(API_URL+"/update/"+id, bodyData, config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

