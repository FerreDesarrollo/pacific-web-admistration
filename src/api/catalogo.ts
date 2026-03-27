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

interface CatalogoForm {
    id ?: number,
    catalogo : File,
    portada : File,
    edicion : string
}

const API_URL = API_BASE + "/api/catalogo";
const token = localStorage.getItem("token");

// METODO GET
export const getAllCatalogos = async (): Promise<ApiResponseData> => {
    try {
        const response = await axios.get(API_URL+"/getAll");
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO POST
export const addCatalogos = async (item : CatalogoForm): Promise<ApiResponse> => {
    const formData = new FormData();
    formData.append("catalogo", item.catalogo);
    formData.append("portada", item.portada);
    formData.append("edicion", item.edicion);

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
export const deleteCatalogo = async (id: number): Promise<ApiResponse> => {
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
export const updateCatalogo = async (id: number, item : CatalogoForm): Promise<ApiResponse> => {
    const formData = new FormData();
    formData.append("catalogo", item.catalogo);
    formData.append('portada' , item.portada);
    formData.append("edicion", item.edicion);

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

