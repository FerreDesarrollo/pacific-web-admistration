export interface ApiResponse<T> {
    error: boolean;
    status: number;
    body: T;
}

export interface ApiResponseWithMessage<T> {
    error: boolean;
    status: number;
    body: {
        message: string;
        data: T;
    };
}
