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
exports.LeaguesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_js_1 = require("../database/prisma.service.js");
let LeaguesService = class LeaguesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.fantasyLeague.findMany({
            include: { teams: true },
        });
    }
    async findOne(leagueId) {
        return this.prisma.fantasyLeague.findUnique({
            where: { leagueId },
            include: { teams: true },
        });
    }
    async create(data) {
        return this.prisma.fantasyLeague.create({
            data: {
                name: data.name,
                season: data.season,
                yahooLeagueId: data.yahooLeagueId,
                teamsCount: data.teamsCount ?? 12,
            },
        });
    }
    async sync(leagueId) {
        return { message: `Sync initiated for league ${leagueId}` };
    }
};
exports.LeaguesService = LeaguesService;
exports.LeaguesService = LeaguesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_js_1.PrismaService])
], LeaguesService);
//# sourceMappingURL=leagues.service.js.map