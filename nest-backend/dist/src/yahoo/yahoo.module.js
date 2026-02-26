"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.YahooModule = void 0;
const common_1 = require("@nestjs/common");
const yahoo_controller_js_1 = require("./yahoo.controller.js");
const yahoo_service_js_1 = require("./yahoo.service.js");
let YahooModule = class YahooModule {
};
exports.YahooModule = YahooModule;
exports.YahooModule = YahooModule = __decorate([
    (0, common_1.Module)({
        controllers: [yahoo_controller_js_1.YahooController],
        providers: [yahoo_service_js_1.YahooService],
        exports: [yahoo_service_js_1.YahooService],
    })
], YahooModule);
//# sourceMappingURL=yahoo.module.js.map