import { HttpClient } from '../core/HttpClient';
import { ApiResponse, ApiResponseWithMessage } from '../core/types';
import { ProductosType } from '../../types';

export class ProductosService extends HttpClient {
    constructor() {
        super();
    }

    async getAllProductos(): Promise<ApiResponse<ProductosType[]>> {
        return this.get<ApiResponse<ProductosType[]>>('/api/productos');
    }

    async addProducto(item: ProductosType): Promise<ApiResponseWithMessage<ProductosType>> {
        const bodyParameters = {
            ...item,
            tecnologias: item.tecnologias ? item.tecnologias.join(';') : ''
        };
        return this.post<ApiResponseWithMessage<ProductosType>>('/api/productos', bodyParameters);
    }

    async getByIdProducto(id: number): Promise<ApiResponse<ProductosType>> {
        return this.get<ApiResponse<ProductosType>>(`/api/productos/${id}`);
    }

    async updateProducto(item: ProductosType): Promise<ApiResponseWithMessage<ProductosType>> {
        const bodyParameters = {
            ...item,
            tecnologias: item.tecnologias ? item.tecnologias.join(';') : ''
        };
        return this.put<ApiResponseWithMessage<ProductosType>>('/api/productos', bodyParameters);
    }

    async deleteProducto(id: number): Promise<ApiResponse<void>> {
        return this.put<ApiResponse<void>>('/api/productos/delete', { id });
    }
}
