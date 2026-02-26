"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectionsModule = void 0;
const common_1 = require("@nestjs/common");
const projections_controller_js_1 = require("./projections.controller.js");
const projections_service_js_1 = require("./projections.service.js");
let ProjectionsModule = class ProjectionsModule {
};
exports.ProjectionsModule = ProjectionsModule;
exports.ProjectionsModule = ProjectionsModule = __decorate([
    (0, common_1.Module)({
        controllers: [projections_controller_js_1.ProjectionsController],
        providers: [projections_service_js_1.ProjectionsService],
        exports: [projections_service_js_1.ProjectionsService],
    })
], ProjectionsModule);
//# sourceMappingURL=projections.module.js.map