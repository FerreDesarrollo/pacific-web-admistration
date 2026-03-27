import axios from "axios";
import { FichasTecnicasReponseType, FichasTecnicasType, FichasTecnicasTypeUpload } from "../types";
import { API_BASE } from "../utils/utils";

interface ApiResponse {
    error: boolean;
    status: number;
    body: FichasTecnicasReponseType;
}
interface ApiResponseData {
    error: boolean;
    status: number;
    body: FichasTecnicasType[];
}
const API_URL = API_BASE + "/api/fichas_tecnicas";
const token = localStorage.getItem("token");

// METODO GET
export const getAllFichasTecnicas = async (): Promise<ApiResponseData> => {
    try {
        const response = await axios.get(API_URL+"/getAll");
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO POST
export const addFichasTecnicas = async (item : FichasTecnicasTypeUpload): Promise<ApiResponse> => {
    const formData = new FormData();
    formData.append("ficha_tecnica", item.ficha_tecnica);
    formData.append("portada", item.portada);
    formData.append("codigo_producto", item.codigo_producto);

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        const response = await axios.post(API_URL+"/upload", formData, config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO DELETE 
export const deleteFichasTecnicas = async (id: number): Promise<ApiResponse> => {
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
export const updateFichasTecnicas = async (id: number, item : FichasTecnicasTypeUpload): Promise<ApiResponse> => {
    const formData = new FormData();
    formData.append("ficha_tecnica", item.ficha_tecnica);
    formData.append('portada' , item.portada)
    formData.append("codigo_producto", item.codigo_producto);

    const config = {
        headers: { Authorization: `Bearer ${token}` }
    };

    try {
        const response = await axios.put(API_URL+"/update/"+id, formData, config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

