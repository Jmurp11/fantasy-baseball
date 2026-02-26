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
exports.TradesController = void 0;
const common_1 = require("@nestjs/common");
const analytics_service_js_1 = require("../analytics-client/analytics.service.js");
const trades_service_js_1 = require("./trades.service.js");
let TradesController = class TradesController {
    analyticsService;
    tradesService;
    constructor(analyticsService, tradesService) {
        this.analyticsService = analyticsService;
        this.tradesService = tradesService;
    }
    evaluateTrade(leagueId, body) {
        return this.analyticsService.evaluateTrade({
            leagueId,
            ...body,
        });
    }
    getTradeHistory(leagueId) {
        return this.tradesService.getTradeHistory(leagueId);
    }
};
exports.TradesController = TradesController;
__decorate([
    (0, common_1.Post)(':leagueId/evaluate'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], TradesController.prototype, "evaluateTrade", null);
__decorate([
    (0, common_1.Get)(':leagueId/history'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TradesController.prototype, "getTradeHistory", null);
exports.TradesController = TradesController = __decorate([
    (0, common_1.Controller)('trades'),
    __metadata("design:paramtypes", [analytics_service_js_1.AnalyticsService,
        trades_service_js_1.TradesService])
], TradesController);
//# sourceMappingURL=trades.controller.js.map