import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { Brand } from './entities/brand.entity';
import { v4 as uuid } from 'uuid';

@Injectable()
export class BrandsService {

  private brands: Brand[] = [
    /* {
      id: uuid(),
      name: 'Toyota',
      createdAt: Date.now(),
      updatedAt: undefined,
    }, */
  ]
  
  create(createBrandDto: CreateBrandDto): Brand {
    const brand: Brand = {
      id: uuid(),
      name: createBrandDto.name.toLocaleLowerCase(),
      createdAt: Date.now(),
      updatedAt: undefined,
    };
    this.brands.push(brand);
    return brand;
  }

  findAll() {
    return this.brands
  }

  findOne(id: string): Brand {
    const brand = this.brands.find(brand => brand.id === id.toString());
    if (!brand) {
      throw new NotFoundException(`La marca con el ID:${id} no se encontro`)
    }
    return brand;
  }

  update(id: string, updateBrandDto: UpdateBrandDto): Brand {
    const brandIndex = this.brands.findIndex(brand => brand.id === id.toString());
    if (brandIndex === -1) {
      throw new NotFoundException(`La marca con el ID:${id} no se encontró`);
    }

    const existingBrand = this.brands[brandIndex];

    const updatedBrand: Brand = {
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

  remove(id: string) {
    const brandIndex = this.brands.findIndex(brand => brand.id === id.toString());
    if (brandIndex === -1) {
      throw new NotFoundException(`La marca con el ID:${id} no se encontró`);
    }
    const [deletedBrand] = this.brands.splice(brandIndex, 1);
    return deletedBrand;
  }

  fillBrandsSeed(brands: Brand[]){
    this.brands = brands
  }
}
