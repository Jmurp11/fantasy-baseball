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
exports.ProjectionsController = void 0;
const common_1 = require("@nestjs/common");
const projections_service_js_1 = require("./projections.service.js");
const analytics_service_js_1 = require("../analytics-client/analytics.service.js");
let ProjectionsController = class ProjectionsController {
    projectionsService;
    analyticsService;
    constructor(projectionsService, analyticsService) {
        this.projectionsService = projectionsService;
        this.analyticsService = analyticsService;
    }
    getProjections(leagueId) {
        return this.projectionsService.findAllByLeague(leagueId);
    }
    getPlayerProjection(leagueId, playerId) {
        return this.projectionsService.findByPlayer(leagueId, playerId);
    }
    rebuildProjections(leagueId) {
        return this.analyticsService.rebuildProjections(leagueId);
    }
};
exports.ProjectionsController = ProjectionsController;
__decorate([
    (0, common_1.Get)(':leagueId'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProjectionsController.prototype, "getProjections", null);
__decorate([
    (0, common_1.Get)(':leagueId/player/:playerId'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Param)('playerId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], ProjectionsController.prototype, "getPlayerProjection", null);
__decorate([
    (0, common_1.Post)(':leagueId/rebuild'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProjectionsController.prototype, "rebuildProjections", null);
exports.ProjectionsController = ProjectionsController = __decorate([
    (0, common_1.Controller)('projections'),
    __metadata("design:paramtypes", [projections_service_js_1.ProjectionsService,
        analytics_service_js_1.AnalyticsService])
], ProjectionsController);
//# sourceMappingURL=projections.controller.js.map