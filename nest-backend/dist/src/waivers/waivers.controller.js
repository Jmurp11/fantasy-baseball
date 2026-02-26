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
exports.WaiversController = void 0;
const common_1 = require("@nestjs/common");
const waivers_service_js_1 = require("./waivers.service.js");
let WaiversController = class WaiversController {
    waiversService;
    constructor(waiversService) {
        this.waiversService = waiversService;
    }
    getAvailablePlayers(leagueId) {
        return this.waiversService.getAvailablePlayers(leagueId);
    }
    getWaiverPriority(leagueId) {
        return this.waiversService.getWaiverPriority(leagueId);
    }
    submitClaim(leagueId, body) {
        return this.waiversService.submitClaim(leagueId, body);
    }
    getTransactions(leagueId) {
        return this.waiversService.getTransactions(leagueId);
    }
};
exports.WaiversController = WaiversController;
__decorate([
    (0, common_1.Get)(':leagueId/available'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WaiversController.prototype, "getAvailablePlayers", null);
__decorate([
    (0, common_1.Get)(':leagueId/priority'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WaiversController.prototype, "getWaiverPriority", null);
__decorate([
    (0, common_1.Post)(':leagueId/claim'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], WaiversController.prototype, "submitClaim", null);
__decorate([
    (0, common_1.Get)(':leagueId/transactions'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WaiversController.prototype, "getTransactions", null);
exports.WaiversController = WaiversController = __decorate([
    (0, common_1.Controller)('waivers'),
    __metadata("design:paramtypes", [waivers_service_js_1.WaiversService])
], WaiversController);
//# sourceMappingURL=waivers.controller.js.map