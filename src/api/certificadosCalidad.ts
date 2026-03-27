import axios from "axios";
import { API_BASE } from "../utils/utils";
import { ApiResponse, ApiResponseWithMessage } from "./core/types";
import { CertificadosCalidad } from "../types";

const API_URL = API_BASE + "/api/certificados";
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
export const getAllCertificadosCalidad = async () : Promise<ApiResponse<CertificadosCalidad[]>> => {
    try {
        const response = await axios.get(API_URL+"/getAll",config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

// METODO POST
export const addCertificadoCalidad = async (item: CertificadosCalidad): Promise<ApiResponseWithMessage<CertificadosCalidad>> => {
    const formData = new FormData();
    formData.append("certificado",item.certificado);
    formData.append("numero_lote", item.numero_lote.toString());
    try {
        const response = await axios.post(API_URL + "/", formData, config);
        return response.data;
    } catch (error) {
        console.error("Error añadiendo el certificado: ", error);
        throw error;
    }

}

// METODO DELETE
export const deleteCertificadoCalidad = async (id: number): Promise<ApiResponse<string>> => {
    try {
        const response = await axios.delete(API_URL + `/delete/${id}`, config);
        return response.data;
    } catch (error) {
        console.error("Error al eliminar el banner", error);
        throw error;        
    }
}

// METODO PUT
export const updateCertificadoCalidad = async (item: CertificadosCalidad): Promise<ApiResponseWithMessage<CertificadosCalidad>> => {
    if (!item.id){
        throw new Error ('ID es requerido')
    }
    const formData = new FormData();
    formData.append("certificado",item.certificado);
    formData.append("numero_lote", item.numero_lote.toString());

    try {
        const response = await axios.put(API_URL + `/update/${item.id}`, formData, configWithFile);
        return response.data;
    } catch (error) {
        console.error("Error al agregar el banner", error);
        throw error;
    }

}

