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
exports.LeaguesController = void 0;
const common_1 = require("@nestjs/common");
const leagues_service_js_1 = require("./leagues.service.js");
let LeaguesController = class LeaguesController {
    leaguesService;
    constructor(leaguesService) {
        this.leaguesService = leaguesService;
    }
    findAll() {
        return this.leaguesService.findAll();
    }
    findOne(leagueId) {
        return this.leaguesService.findOne(leagueId);
    }
    create(body) {
        return this.leaguesService.create(body);
    }
    sync(leagueId) {
        return this.leaguesService.sync(leagueId);
    }
};
exports.LeaguesController = LeaguesController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], LeaguesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':leagueId'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaguesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], LeaguesController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':leagueId/sync'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], LeaguesController.prototype, "sync", null);
exports.LeaguesController = LeaguesController = __decorate([
    (0, common_1.Controller)('leagues'),
    __metadata("design:paramtypes", [leagues_service_js_1.LeaguesService])
], LeaguesController);
//# sourceMappingURL=leagues.controller.js.map