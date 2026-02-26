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
exports.WaiversService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../database/prisma.service.js");
let WaiversService = class WaiversService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAvailablePlayers(leagueId) {
        const rosteredPlayerIds = await this.prisma.fantasyRoster.findMany({
            where: { leagueId, isActive: true },
            select: { playerId: true },
        });
        const ids = rosteredPlayerIds
            .map((r) => r.playerId)
            .filter((id) => id !== null);
        return this.prisma.mlbPlayer.findMany({
            where: {
                playerId: { notIn: ids },
            },
            include: {
                rosProjections: { take: 1, orderBy: { createdAt: 'desc' } },
            },
        });
    }
    async getWaiverPriority(leagueId) {
        return this.prisma.waiverPriority.findMany({
            where: { leagueId },
            orderBy: { priorityRank: 'asc' },
            include: { team: true },
        });
    }
    async submitClaim(leagueId, body) {
        return this.prisma.fantasyTransaction.create({
            data: {
                leagueId,
                teamId: body.teamId,
                playerId: body.playerId,
                transactionType: 'waiver_claim',
            },
        });
    }
    async getTransactions(leagueId) {
        return this.prisma.fantasyTransaction.findMany({
            where: { leagueId },
            orderBy: { transactionDate: 'desc' },
            include: { team: true, player: true },
        });
    }
};
exports.WaiversService = WaiversService;
exports.WaiversService = WaiversService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], WaiversService);
//# sourceMappingURL=waivers.service.js.map