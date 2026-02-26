"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const bull_1 = require("@nestjs/bull");
const schedule_1 = require("@nestjs/schedule");
const database_module_js_1 = require("./database/database.module.js");
const analytics_client_module_js_1 = require("./analytics-client/analytics-client.module.js");
const projections_module_js_1 = require("./projections/projections.module.js");
const simulation_module_js_1 = require("./simulation/simulation.module.js");
const waivers_module_js_1 = require("./waivers/waivers.module.js");
const trades_module_js_1 = require("./trades/trades.module.js");
const copilot_module_js_1 = require("./copilot/copilot.module.js");
const leagues_module_js_1 = require("./leagues/leagues.module.js");
const rosters_module_js_1 = require("./rosters/rosters.module.js");
const yahoo_module_js_1 = require("./yahoo/yahoo.module.js");
const queue_module_js_1 = require("./queue/queue.module.js");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            schedule_1.ScheduleModule.forRoot(),
            bull_1.BullModule.forRoot({
                redis: {
                    host: process.env.REDIS_HOST || 'redis',
                    port: parseInt(process.env.REDIS_PORT || '6379'),
                },
            }),
            database_module_js_1.DatabaseModule,
            analytics_client_module_js_1.AnalyticsClientModule,
            projections_module_js_1.ProjectionsModule,
            simulation_module_js_1.SimulationModule,
            waivers_module_js_1.WaiversModule,
            trades_module_js_1.TradesModule,
            copilot_module_js_1.CopilotModule,
            leagues_module_js_1.LeaguesModule,
            rosters_module_js_1.RostersModule,
            yahoo_module_js_1.YahooModule,
            queue_module_js_1.QueueModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map