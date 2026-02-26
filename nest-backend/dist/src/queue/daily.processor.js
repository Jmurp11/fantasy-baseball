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
exports.DailyProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const analytics_service_js_1 = require("../analytics-client/analytics.service.js");
const prisma_service_js_1 = require("../database/prisma.service.js");
const schedule_1 = require("@nestjs/schedule");
function getCurrentWeek() {
    const seasonStart = new Date(new Date().getFullYear(), 2, 20);
    const now = new Date();
    return Math.ceil((now.getTime() - seasonStart.getTime()) / (7 * 24 * 60 * 60 * 1000));
}
let DailyProcessor = class DailyProcessor {
    analytics;
    prisma;
    queue;
    mlbQueue;
    constructor(analytics, prisma, queue, mlbQueue) {
        this.analytics = analytics;
        this.prisma = prisma;
        this.queue = queue;
        this.mlbQueue = mlbQueue;
    }
    async scheduleDailyPipeline() {
        await this.mlbQueue.add('ingest-mlb', {});
    }
    async scheduleWeeklySimulation() {
        const leagues = await this.prisma.fantasyLeague.findMany();
        const week = getCurrentWeek();
        for (const league of leagues) {
            await this.queue.add('simulate', {
                leagueId: league.leagueId,
                week,
            });
        }
    }
    async handleRebuild(job) {
        if (job.data.leagueId === 'all') {
            const leagues = await this.prisma.fantasyLeague.findMany();
            for (const league of leagues) {
                await this.analytics.rebuildProjections(league.leagueId);
            }
        }
        else {
            await this.analytics.rebuildProjections(job.data.leagueId);
        }
    }
    async handleSimulation(job) {
        await this.analytics.simulateMatchup(job.data.leagueId, job.data.week);
    }
};
exports.DailyProcessor = DailyProcessor;
__decorate([
    (0, schedule_1.Cron)('0 3 * * *'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DailyProcessor.prototype, "scheduleDailyPipeline", null);
__decorate([
    (0, schedule_1.Cron)('0 23 * * 0'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DailyProcessor.prototype, "scheduleWeeklySimulation", null);
__decorate([
    (0, bull_1.Process)('rebuild'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DailyProcessor.prototype, "handleRebuild", null);
__decorate([
    (0, bull_1.Process)('simulate'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DailyProcessor.prototype, "handleSimulation", null);
exports.DailyProcessor = DailyProcessor = __decorate([
    (0, bull_1.Processor)('daily-jobs'),
    __param(2, (0, bull_1.InjectQueue)('daily-jobs')),
    __param(3, (0, bull_1.InjectQueue)('daily-mlb-update')),
    __metadata("design:paramtypes", [analytics_service_js_1.AnalyticsService,
        prisma_service_js_1.PrismaService, Object, Object])
], DailyProcessor);
//# sourceMappingURL=daily.processor.js.map