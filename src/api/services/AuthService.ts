import { Auth } from '../../types';
import { HttpClient } from '../core/HttpClient';
import { ApiResponse } from '../core/types';

export class AuthService extends HttpClient {
    constructor() {
        super();
    }
    async postAuth(user: Auth): Promise<ApiResponse<string>> {
        return this.post<ApiResponse<string>>('/api/auth/login',user)
    }
}