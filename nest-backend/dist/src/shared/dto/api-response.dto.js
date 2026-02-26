"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponseDto = void 0;
class ApiResponseDto {
    data;
    statusCode;
    message;
    constructor(data, statusCode = 200, message) {
        this.data = data;
        this.statusCode = statusCode;
        this.message = message;
    }
}
exports.ApiResponseDto = ApiResponseDto;
//# sourceMappingURL=api-response.dto.js.map