"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
let AnalyticsService = class AnalyticsService {
    baseUrl = process.env.ANALYTICS_BASE_URL || 'http://analytics:8000';
    async rebuildProjections(leagueId) {
        const res = await axios_1.default.post(`${this.baseUrl}/projections/rebuild`, {
            leagueId,
        });
        return res.data;
    }
    async simulateMatchup(leagueId, week) {
        const res = await axios_1.default.post(`${this.baseUrl}/simulation/run`, {
            leagueId,
            week,
        });
        return res.data;
    }
    async evaluateTrade(payload) {
        const res = await axios_1.default.post(`${this.baseUrl}/trades/evaluate`, payload);
        return res.data;
    }
    async ingestMlbDaily(date) {
        const res = await axios_1.default.post(`${this.baseUrl}/ingest/mlb`, { date });
        return res.data;
    }
    async ingestRetrosheet(directory, seasons) {
        const res = await axios_1.default.post(`${this.baseUrl}/ingest/retrosheet`, {
            directory,
            seasons,
        });
        return res.data;
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)()
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map