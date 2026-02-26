export declare class ApiResponseDto<T> {
    data: T;
    statusCode: number;
    message?: string;
    constructor(data: T, statusCode?: number, message?: string);
}
