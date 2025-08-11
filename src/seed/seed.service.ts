import { Injectable } from '@nestjs/common';
import { CarsService } from 'src/cars/cars.service';
import { CarsSeed } from './data/cars.seed';
import { BrandsService } from 'src/brands/brands.service';
import { BrandsSeed } from './data/brands.seed';

@Injectable()
export class SeedService {

  constructor(
    private readonly carService: CarsService,// ✅ Inyección directa gracias al exports + imports
    private readonly brandService: BrandsService
  ){}
 
  runSeede() {
    this.carService.fillCarsSeed(CarsSeed)
    this.brandService.fillBrandsSeed(BrandsSeed)
    return `This action returns all seed`;
  }


}
