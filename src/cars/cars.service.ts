import { BadRequestException, Injectable, NotFoundException, Param, Patch } from '@nestjs/common';
import { Car } from './interfaces/car.interface';
import { v4 as uuid } from 'uuid';
import { CreateCarDTO } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
// 🧩 Declara esta clase como un servicio inyectable (Provider)
export class CarsService {
  // 🗃️ Datos simulados como si fueran registros de una base de datos.
  private cars: Car[] = [
    /* { id: uuid(), marca: 'Honda', modelo: 'Civic' }, */
   
  ];

  getCarById(id: string) {
    // 🔍 Busca el carro por ID.
    const car = this.cars.find((car) => car.id === id);
    if (!car) {
      // 🚫 Si no encuentra el carro, lanza una excepción (Exception Filter)
      throw new NotFoundException(`Car with id ${id} not found`);
    }
    return car;
  }

  getAllCars() {
    // 📋 Devuelve todos los carros.
    return this.cars;
  }

  createCar(createCarDto: CreateCarDTO) {
    this.cars.push({
      id: uuid(),
      ...createCarDto,
    });

    return { message: 'Se añadio el carro correctamente' };
  }

  updateCar(id: string, updateCarDto: UpdateCarDto) {

    const carIndex = this.cars.findIndex(car => car.id === id);
    if (carIndex === -1) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }

  

    // Si el DTO trae un id y no coincide, error
    if (updateCarDto.id && updateCarDto.id !== id) {
      throw new BadRequestException('Los IDs no coinciden');
    }

    // Actualiza solo los campos proporcionados (marca, modelo)
    const updatedCar: Car = {
      ...this.cars[carIndex],
      ...updateCarDto,
      id: this.cars[carIndex].id, // Siempre mantiene el id original
    };

    this.cars[carIndex] = updatedCar;
    return updatedCar;
  }

  deleteCar(id: string) {
    const carIndex = this.cars.findIndex(car => car.id === id);
    if (carIndex === -1) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }
    this.cars.splice(carIndex, 1);
    return { message: `Car with id ${id} deleted successfully` };
  }

  fillCarsSeed(cars: Car[]){
    this.cars = cars
  }
}

/* 
!🛡️ Exception Filters (NotFoundException)
?Concepto	¿Qué es?	¿Para qué sirve?
*Exception Filters	Mecanismo para capturar y manejar errores de forma controlada en NestJS.	Permiten enviar respuestas HTTP adecuadas según el tipo de error.
*NotFoundException	Excepción que lanza un error HTTP 404.	Se usa cuando un recurso no existe. */

/* {
    "statusCode": 404,
    "message": "Car with id 99 not found",
    "error": "Not Found"
  }
   */
