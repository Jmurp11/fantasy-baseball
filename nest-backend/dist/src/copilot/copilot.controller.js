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
exports.CopilotController = void 0;
const common_1 = require("@nestjs/common");
let CopilotController = class CopilotController {
    ask(leagueId, question) {
        return {
            answer: 'Copilot is not yet configured. This feature will use an LLM to answer fantasy baseball questions.',
        };
    }
    getRecommendations(leagueId) {
        return [];
    }
};
exports.CopilotController = CopilotController;
__decorate([
    (0, common_1.Post)(':leagueId/ask'),
    __param(0, (0, common_1.Param)('leagueId')),
    __param(1, (0, common_1.Body)('question')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CopilotController.prototype, "ask", null);
__decorate([
    (0, common_1.Get)(':leagueId/recommendations'),
    __param(0, (0, common_1.Param)('leagueId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CopilotController.prototype, "getRecommendations", null);
exports.CopilotController = CopilotController = __decorate([
    (0, common_1.Controller)('copilot')
], CopilotController);
//# sourceMappingURL=copilot.controller.js.map