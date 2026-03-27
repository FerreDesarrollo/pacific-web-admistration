import axios from "axios";
import { API_BASE } from "../utils/utils";
import { ApiResponse, ApiResponseWithMessage } from "./core/types";
import { BannerResponse } from "../types";

const API_URL = API_BASE + "/api/banners";
const token = localStorage.getItem("token");
const config = {
    headers: { Authorization: `Bearer ${token}` }
}

const configWithFile = {
    headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data" // Importante para subir archivos
    }  
}

// METODO GET
export const getAllBanners = async () : Promise<ApiResponse<BannerResponse[]>> => {
    try {
        const response = await axios.get(API_URL+"/");
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO POST
export const addBanner = async (item: BannerResponse): Promise<ApiResponseWithMessage<BannerResponse>> => {
    const formData = new FormData();
    formData.append("imagen",item.imagen);
    formData.append("orden", item.orden.toString());
    formData.append("activo", item.activo.toString());
    formData.append("fecha_creacion", item.fecha_creacion);
    try {
        const response = await axios.post(API_URL + "/", formData, config);
        return response.data;
    } catch (error) {
        console.error("Error al agregar el banner", error);
        throw error;
    }

}

// METODO DELETE
export const deleteBanner = async (id: number): Promise<ApiResponse<string>> => {
    try {
        const response = await axios.delete(API_URL + "/" + id, config);
        return response.data;
    } catch (error) {
        console.error("Error al eliminar el banner", error);
        throw error;        
    }
}

// METODO PUT
export const updateBanner = async (item: BannerResponse): Promise<ApiResponseWithMessage<BannerResponse>> => {
    const formData = new FormData();
    if(item.imagen && item.imagen.length <= 0) { formData.append("imagen",item.imagen) }
    if (item.id !== undefined && item.id !== null) {
        formData.append("id", item.id.toString());
    }else{
        console.warn("ID es undefined o null");
    }
    formData.append("orden", item.orden.toString());
    formData.append("activo", item.activo.toString());
    formData.append("fecha_creacion", item.fecha_creacion);
    try {
        const response = await axios.put(API_URL + "/", formData, configWithFile);
        return response.data;
    } catch (error) {
        console.error("Error al agregar el banner", error);
        throw error;
    }

}

