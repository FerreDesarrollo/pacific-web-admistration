import { HttpClient } from '../core/HttpClient';
import { ApiResponse, ApiResponseWithMessage } from '../core/types';
import { UserType } from '../../types';

export class UsuariosService extends HttpClient {
    constructor() {
        super();
    }

    async getAllUsuarios(): Promise<ApiResponse<UserType[]>> {
        return this.get<ApiResponse<UserType[]>>('/api/usuarios');
    }

    async addUser(item: UserType): Promise<ApiResponseWithMessage<UserType>> {
        return this.post<ApiResponseWithMessage<UserType>>('/api/auth/registro', item);
    }
    
    async deleteUsuario(id: number): Promise<ApiResponse<string>> {
        return this.put<ApiResponse<string>>('/api/usuarios/', { id });
    }
}
