
import { Car } from "src/cars/interfaces/car.interface";
import { v4 as uuid } from "uuid";
//Clases o interfaces que no tiene sierta dependencia podemos importarlas aqui sin necesidad de importarlas el modulo, del recurso o el módulo raíz
export const CarsSeed: Car[] = [
  { id: uuid(), marca: 'Honda', modelo: 'Civic' },
  { id: uuid(), marca: 'Toyota', modelo: 'Corolla' },
  { id: uuid(), marca: 'VW', modelo: 'Golf' },
  { id: uuid(), marca: 'Ford', modelo: 'Focus' },
  { id: uuid(), marca: 'Chevrolet', modelo: 'Cruze' },
  { id: uuid(), marca: 'Mazda', modelo: '3' },
  { id: uuid(), marca: 'Nissan', modelo: 'Sentra' },
  { id: uuid(), marca: 'Hyundai', modelo: 'Elantra' },
  { id: uuid(), marca: 'Kia', modelo: 'Forte' },
  { id: uuid(), marca: 'Renault', modelo: 'Fluence' },
]