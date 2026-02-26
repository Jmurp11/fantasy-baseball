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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.YahooService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = __importDefault(require("axios"));
let YahooService = class YahooService {
    config;
    clientId;
    clientSecret;
    baseUrl = 'https://fantasysports.yahooapis.com/fantasy/v2';
    constructor(config) {
        this.config = config;
        this.clientId = this.config.get('YAHOO_CLIENT_ID') || '';
        this.clientSecret = this.config.get('YAHOO_CLIENT_SECRET') || '';
    }
    async getLeagueInfo(accessToken, leagueKey) {
        const res = await axios_1.default.get(`${this.baseUrl}/league/${leagueKey}?format=json`, { headers: { Authorization: `Bearer ${accessToken}` } });
        return res.data;
    }
    async getRoster(accessToken, teamKey) {
        const res = await axios_1.default.get(`${this.baseUrl}/team/${teamKey}/roster?format=json`, { headers: { Authorization: `Bearer ${accessToken}` } });
        return res.data;
    }
    async getMatchups(accessToken, leagueKey, week) {
        const res = await axios_1.default.get(`${this.baseUrl}/league/${leagueKey}/scoreboard;week=${week}?format=json`, { headers: { Authorization: `Bearer ${accessToken}` } });
        return res.data;
    }
    async getAvailablePlayers(accessToken, leagueKey) {
        const res = await axios_1.default.get(`${this.baseUrl}/league/${leagueKey}/players;status=A?format=json`, { headers: { Authorization: `Bearer ${accessToken}` } });
        return res.data;
    }
};
exports.YahooService = YahooService;
exports.YahooService = YahooService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], YahooService);
//# sourceMappingURL=yahoo.service.js.map