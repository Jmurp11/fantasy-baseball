export class ApiResponseDto<T> {
  data: T;
  statusCode: number;
  message?: string;

  constructor(data: T, statusCode = 200, message?: string) {
    this.data = data;
    this.statusCode = statusCode;
    this.message = message;
  }
}
