import { Brand } from 'src/brands/entities/brand.entity';
import { v4 as uuid } from 'uuid';

export const BrandsSeed: Brand[] = [
  { id: uuid(), name: 'Toyota', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Honda', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Ford', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Chevrolet', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Nissan', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Volkswagen', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Hyundai', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Kia', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Mazda', createdAt: Date.now(), updatedAt: undefined },
  { id: uuid(), name: 'Renault', createdAt: Date.now(), updatedAt: undefined },
];
