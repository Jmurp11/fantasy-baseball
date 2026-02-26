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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectionsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../database/prisma.service.js");
let ProjectionsService = class ProjectionsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAllByLeague(leagueId) {
        return this.prisma.playerWeeklyProjection.findMany({
            where: { leagueId },
            include: { player: true },
        });
    }
    async findByPlayer(leagueId, playerId) {
        return this.prisma.playerWeeklyProjection.findMany({
            where: { leagueId, playerId },
            include: { player: true },
        });
    }
};
exports.ProjectionsService = ProjectionsService;
exports.ProjectionsService = ProjectionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], ProjectionsService);
//# sourceMappingURL=projections.service.js.map