import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { API_BASE } from '../../utils/utils';

export class HttpClient {
    private axiosInstance: AxiosInstance;

    constructor(baseURL: string = API_BASE) {
        this.axiosInstance = axios.create({
            baseURL,
            headers: this.getHeaders(),
        });

        this.setupInterceptors();
    }

    private getHeaders(): Record<string, string> {
        const token = localStorage.getItem('token');
        return {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
        };
    }

    private setupInterceptors(): void {
        this.axiosInstance.interceptors.response.use(
            response => response,
            error => {
                console.error('API Error:', error);
                throw error;
            }
        );
    }

    protected async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.axiosInstance.get<T>(url, config);
        return response.data;
    }

    protected async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.axiosInstance.post<T>(url, data, config);
        return response.data;
    }

    protected async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.axiosInstance.put<T>(url, data, config);
        return response.data;
    }

    protected async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
        const response = await this.axiosInstance.delete<T>(url, config);
        return response.data;
    }
}
