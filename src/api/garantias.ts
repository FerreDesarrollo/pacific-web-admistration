import axios from "axios";
import { API_BASE } from "../utils/utils";
import { ApiResponse } from "./core/types";
import { GarantiasResponse } from "../types";

const API_URL = API_BASE + "/api/garantias";
const token = localStorage.getItem("token");
const config = {
    headers: { Authorization: `Bearer ${token}` }
}



// METODO GET
export const getAllGarantias = async () : Promise<ApiResponse<GarantiasResponse[]>> => {
    try {
        const response = await axios.get(API_URL+"/");
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}

export const deleteGarantia = async (id : number) : Promise<ApiResponse<string>> => {
    try {
        const response = await axios.delete(API_URL+"/" + id,config);
        return response.data;
    } catch (error) {
        console.error("Error interno", error);
        throw error;
    }
}


