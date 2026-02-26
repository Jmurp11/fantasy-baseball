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
exports.RostersController = void 0;
const common_1 = require("@nestjs/common");
const rosters_service_js_1 = require("./rosters.service.js");
let RostersController = class RostersController {
    rostersService;
    constructor(rostersService) {
        this.rostersService = rostersService;
    }
    getRoster(leagueId, teamId) {
        return this.rostersService.getRoster(leagueId, teamId);
    }
    getKeepers(leagueId, teamId) {
        return this.rostersService.getKeepers(leagueId, teamId);
    }
    setKeepers(leagueId, teamId, body) {
        return this.rostersService.setKeepers(leagueId, teamId, body.keepers);
    }
};
exports.RostersController = RostersController;
__decorate([
    (0, common_1.Get)(':leagueId/:teamId'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Param)('teamId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], RostersController.prototype, "getRoster", null);
__decorate([
    (0, common_1.Get)(':leagueId/:teamId/keepers'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Param)('teamId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], RostersController.prototype, "getKeepers", null);
__decorate([
    (0, common_1.Post)(':leagueId/:teamId/keepers'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Param)('teamId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], RostersController.prototype, "setKeepers", null);
exports.RostersController = RostersController = __decorate([
    (0, common_1.Controller)('rosters'),
    __metadata("design:paramtypes", [rosters_service_js_1.RostersService])
], RostersController);
//# sourceMappingURL=rosters.controller.js.map