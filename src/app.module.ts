
/* 
! 🔥 ¿Qué es AppModule?
* Es el módulo raíz (root module) de la aplicación.
* Todos los demás módulos se importarán dentro de este módulo principal. */

import { Module } from '@nestjs/common';
// *🧩 Importa el decorador @Module() desde @nestjs/common
// *@Module es el corazón de NestJS para agrupar controladores, servicios, proveedores, y otros módulos.

import { AppController } from './app.controller';
//! 📥 Importa el controlador principal de la aplicación (AppController)
//! Los controladores manejan las rutas HTTP (GET, POST, etc).

import { AppService } from './app.service';
import { CarsModule } from './cars/cars.module';
import { BrandsModule } from './brands/brands.module';
import { SeedModule } from './seed/seed.module';
//! 🛠️ Importa el servicio principal de la aplicación (AppService)
//!  Los servicios contienen la lógica de negocio y son inyectables en otros componentes.

@Module({
  //! 🧩 Decorador @Module() define las piezas que forman parte de este módulo.

  imports: [CarsModule, BrandsModule, SeedModule],
  //* 🏗️ Aquí se importan otros módulos (por ahora vacío porque es el módulo raíz simple).
  //* En proyectos más grandes aquí irán módulos como UsersModule, ProductsModule, etc.

  controllers: [AppController],
  //* 🕹️ Lista de controladores que maneja este módulo (aquí está el AppController).

  providers: [AppService],
  //* 🛠️ Lista de proveedores (Services, Repositories, Pipes, etc.) que estarán disponibles dentro del módulo.
  //* Aquí está el AppService, el cual será inyectable en controladores o en otros servicios.
})
export class AppModule {}
//? 📦 Exporta la clase AppModule, que será el Módulo raíz de la aplicación.


/* 
!🧠 Resumen Clave:
todo:        Sección	                                 ¿Qué hace?
*            imports	                                   Lista de módulos que se inyectarán en este módulo. (Ej: DatabaseModule, UserModule, etc.)
*            controllers	                               Controladores que manejarán las rutas dentro de este módulo.
*            providers	                                 Servicios, Pipes, Guards, Repositories, etc. que serán inyectados donde se necesiten. */