"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.YahooController = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let YahooController = class YahooController {
    config;
    constructor(config) {
        this.config = config;
    }
    authorize(res) {
        const clientId = this.config.get('YAHOO_CLIENT_ID');
        const redirectUri = this.config.get('YAHOO_REDIRECT_URI') ||
            'http://localhost:3000/api/yahoo/callback';
        const authUrl = `https://api.login.yahoo.com/oauth2/request_auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code`;
        res.redirect(authUrl);
    }
    async callback(code) {
        return { message: 'OAuth callback received', code };
    }
};
exports.YahooController = YahooController;
__decorate([
    (0, common_1.Get)('auth'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], YahooController.prototype, "authorize", null);
__decorate([
    (0, common_1.Get)('callback'),
    __param(0, (0, common_1.Query)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], YahooController.prototype, "callback", null);
exports.YahooController = YahooController = __decorate([
    (0, common_1.Controller)('yahoo'),
    __metadata("design:paramtypes", [config_1.ConfigService])
], YahooController);
//# sourceMappingURL=yahoo.controller.js.map