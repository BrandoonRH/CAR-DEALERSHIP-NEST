import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { CarsModule } from 'src/cars/cars.module';
import { BrandsModule } from 'src/brands/brands.module';

@Module({
  controllers: [SeedController],
  providers: [SeedService],
  imports: [CarsModule, BrandsModule] // 👈🏽 Importamos los módulos, no directamente los servicios.
})
export class SeedModule {}

/*
! 🚀 Seed Module Flow — Uso de Servicios de Otros Módulos en NestJS 🔄

?🎯 Objetivo:
* Ejecutar un **endpoint de seed** que llene la base de datos inicial (Cars y Brands) reutilizando los servicios ya creados en sus respectivos módulos (CarsService y BrandsService).

? 🧩 Problema Común:
*Cuando queremos usar un servicio de otro módulo (ej: usar CarsService dentro de SeedService), **NestJS necesita saber cómo "inyectar" ese servicio**.
*Por defecto, los servicios son "privados" dentro de su módulo, por eso necesitamos **exportarlos** explícitamente.

? 🔍 Explicación Paso a Paso:

* 1️⃣ ➡️ **Exportar el Servicio en el Módulo Original (CarsModule & BrandsModule)**
* 2️⃣ ➡️ Importar el Módulo en SeedModule
* imports: Aquí no importamos directamente el servicio, sino el Módulo que ya expuso (exports) su servicio. Así, NestJS puede resolver la dependencia automáticamente  cuando      inyectemos el servicio en el constructor.
* 3️⃣ ➡️ Inyectar los Servicios en el SeedService
*Gracias al paso anterior, NestJS sabrá de dónde sacar las instancias de CarsService y BrandsService cuando construya el SeedService.
*4️⃣ ➡️ Flujo de Uso desde el Controller

? Al llamar a este endpoint /seed, ejecutas la lógica de llenar la base de datos usando los servicios reutilizados.

!🔑 ¿Por qué IMPORTAS el módulo y no solo el servicio?

*NestJS trabaja a nivel de Módulos para organizar la aplicación.

*Cuando importas un módulo, NestJS carga sus providers (services, repositories, etc.) que estén exportados.

*No puedes importar directamente un servicio en el imports de un módulo, siempre debes importar el módulo que "lo exporta".

*Esto mantiene la arquitectura modular y facilita la escalabilidad del proyecto.

!📦 En resumen:

*Si quieres usar un servicio en otro módulo ➡️ exports en su módulo original.

*Luego en el módulo que lo necesita ➡️ imports: [EseModulo].

*Finalmente lo inyectas en el constructor como cualquier otro service.

*/
