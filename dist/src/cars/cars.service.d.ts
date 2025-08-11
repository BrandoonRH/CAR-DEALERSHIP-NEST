import { Car } from './interfaces/car.interface';
import { CreateCarDTO } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
export declare class CarsService {
    private cars;
    getCarById(id: string): Car;
    getAllCars(): Car[];
    createCar(createCarDto: CreateCarDTO): {
        message: string;
    };
    updateCar(id: string, updateCarDto: UpdateCarDto): Car;
    deleteCar(id: string): {
        message: string;
    };
    fillCarsSeed(cars: Car[]): void;
}
