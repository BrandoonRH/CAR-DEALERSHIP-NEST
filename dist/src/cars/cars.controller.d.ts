import { CarsService } from './cars.service';
import { CreateCarDTO } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    getAllCars(): import("./interfaces/car.interface").Car[];
    create(createCarDto: CreateCarDTO): {
        message: string;
    };
    getCarById(id: string): import("./interfaces/car.interface").Car;
    updateCar(id: string, updateCarDto: UpdateCarDto): import("./interfaces/car.interface").Car;
    deleteCar(id: string): void;
}
