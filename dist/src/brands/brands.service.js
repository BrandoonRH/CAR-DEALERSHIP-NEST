"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrandsService = void 0;
const common_1 = require("@nestjs/common");
const uuid_1 = require("uuid");
let BrandsService = class BrandsService {
    brands = [];
    create(createBrandDto) {
        const brand = {
            id: (0, uuid_1.v4)(),
            name: createBrandDto.name.toLocaleLowerCase(),
            createdAt: Date.now(),
            updatedAt: undefined,
        };
        this.brands.push(brand);
        return brand;
    }
    findAll() {
        return this.brands;
    }
    findOne(id) {
        const brand = this.brands.find(brand => brand.id === id.toString());
        if (!brand) {
            throw new common_1.NotFoundException(`La marca con el ID:${id} no se encontro`);
        }
        return brand;
    }
    update(id, updateBrandDto) {
        const brandIndex = this.brands.findIndex(brand => brand.id === id.toString());
        if (brandIndex === -1) {
            throw new common_1.NotFoundException(`La marca con el ID:${id} no se encontró`);
        }
        const existingBrand = this.brands[brandIndex];
        const updatedBrand = {
            ...existingBrand,
            ...updateBrandDto,
            name: updateBrandDto.name
                ? updateBrandDto.name.toLocaleLowerCase()
                : existingBrand.name,
            updatedAt: Date.now(),
        };
        this.brands[brandIndex] = updatedBrand;
        return updatedBrand;
    }
    remove(id) {
        const brandIndex = this.brands.findIndex(brand => brand.id === id.toString());
        if (brandIndex === -1) {
            throw new common_1.NotFoundException(`La marca con el ID:${id} no se encontró`);
        }
        const [deletedBrand] = this.brands.splice(brandIndex, 1);
        return deletedBrand;
    }
    fillBrandsSeed(brands) {
        this.brands = brands;
    }
};
exports.BrandsService = BrandsService;
exports.BrandsService = BrandsService = __decorate([
    (0, common_1.Injectable)()
], BrandsService);
//# sourceMappingURL=brands.service.js.map