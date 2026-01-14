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
exports.FaqsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../shared/prisma/prisma.service");
let FaqsService = class FaqsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createFaqDto) {
        const faq = await this.prisma.faq.create({
            data: {
                question: createFaqDto.question,
                answer: createFaqDto.answer,
                isActive: createFaqDto.isActive ?? true,
                sortOrder: createFaqDto.sortOrder ?? 0,
            },
        });
        return this.mapToResponseDto(faq);
    }
    async findAll() {
        const faqs = await this.prisma.faq.findMany({
            where: { deletedAt: null },
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        });
        return faqs.map((faq) => this.mapToResponseDto(faq));
    }
    async findActive() {
        const faqs = await this.prisma.faq.findMany({
            where: {
                deletedAt: null,
                isActive: true,
            },
            orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
        });
        return faqs.map((faq) => this.mapToResponseDto(faq));
    }
    async findOne(id) {
        const faq = await this.prisma.faq.findFirst({
            where: { id, deletedAt: null },
        });
        if (!faq) {
            throw new common_1.NotFoundException(`FAQ with ID ${id} not found`);
        }
        return this.mapToResponseDto(faq);
    }
    async update(id, updateFaqDto) {
        const existingFaq = await this.prisma.faq.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingFaq) {
            throw new common_1.NotFoundException(`FAQ with ID ${id} not found`);
        }
        const faq = await this.prisma.faq.update({
            where: { id },
            data: {
                question: updateFaqDto.question,
                answer: updateFaqDto.answer,
                isActive: updateFaqDto.isActive,
                sortOrder: updateFaqDto.sortOrder,
            },
        });
        return this.mapToResponseDto(faq);
    }
    async remove(id) {
        const existingFaq = await this.prisma.faq.findFirst({
            where: { id, deletedAt: null },
        });
        if (!existingFaq) {
            throw new common_1.NotFoundException(`FAQ with ID ${id} not found`);
        }
        await this.prisma.faq.update({
            where: { id },
            data: { deletedAt: new Date() },
        });
    }
    mapToResponseDto(faq) {
        return {
            id: faq.id,
            question: faq.question,
            answer: faq.answer,
            isActive: faq.isActive,
            sortOrder: faq.sortOrder,
            createdAt: faq.createdAt,
            updatedAt: faq.updatedAt,
        };
    }
};
exports.FaqsService = FaqsService;
exports.FaqsService = FaqsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FaqsService);
//# sourceMappingURL=faqs.service.js.map