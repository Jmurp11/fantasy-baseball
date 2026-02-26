import { ConfigService } from '@nestjs/config';
export declare class YahooController {
    private config;
    constructor(config: ConfigService);
    authorize(res: any): void;
    callback(code: string): Promise<{
        message: string;
        code: string;
    }>;
}
