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
exports.SchoolYearsController = void 0;
const common_1 = require("@nestjs/common");
const school_years_service_1 = require("./school-years.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let SchoolYearsController = class SchoolYearsController {
    constructor(schoolYearsService) {
        this.schoolYearsService = schoolYearsService;
    }
    async findAll() {
        return this.schoolYearsService.findAll();
    }
    async findActive() {
        return this.schoolYearsService.findActive();
    }
};
exports.SchoolYearsController = SchoolYearsController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SchoolYearsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('active'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SchoolYearsController.prototype, "findActive", null);
exports.SchoolYearsController = SchoolYearsController = __decorate([
    (0, common_1.Controller)('school-years'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [school_years_service_1.SchoolYearsService])
], SchoolYearsController);
//# sourceMappingURL=school-years.controller.js.map