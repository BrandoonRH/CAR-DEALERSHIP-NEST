import { Module } from '@nestjs/common';
import { BrandsService } from './brands.service';
import { BrandsController } from './brands.controller';

@Module({
  controllers: [BrandsController],
  providers: [BrandsService],
  exports: [BrandsService] // 👈🏽 🔓 Exportamos BrandsService para que pueda ser usado fuera de este módulo.
  //!exports: Le dice a Nest que este provider (BrandService) estará disponible para otros módulos que lo importen.
})
export class BrandsModule {}


/*
! 🚀 Comando: nest g res brands --no-spec
? g ➡️ generate (genera archivos)
? res ➡️ resource (recurso completo: módulo, controlador, servicio, DTOs, entidad)
? brands ➡️ Nombre del recurso (nombre de la carpeta y prefijo de las rutas)
? --no-spec ➡️ No crear archivos de pruebas unitarias (.spec.ts)

todo: 🛠️ ¿Qué hizo este comando?
*     NestJS CLI generó automáticamente la estructura básica de un CRUD para la entidad "brands":

📂 src/brands/
 ├── brands.controller.ts          //* Controlador que maneja las rutas HTTP (GET, POST, PATCH, DELETE)
 ├── brands.module.ts              //* Módulo que agrupa controlador, servicio y declara las dependencias necesarias
 ├── brands.service.ts             //* Servicio que contiene la lógica de negocio (providers)
 ├── dto/
 │    ├── create-brand.dto.ts      //* DTO para validar la data al crear una marca
 │    └── update-brand.dto.ts      //* DTO para validar la data al actualizar una marca (puede extender de create)
 └── entities/
      └── brand.entity.ts          //* Representación de la entidad Brand (para TypeORM u otra lógica futura)

!📝 Otros cambios importantes:
* 🛠️ package.json ➡️ Actualización de dependencias si es necesario (a veces CLI corrige cosas).
* 🧩 src/app.module.ts ➡️ Se importó automáticamente BrandsModule.

?🌐 ¿Qué transport layer se seleccionó?
* REST API ➡️ El controlador generado tiene las rutas básicas: @Get(), @Post(), @Patch(), @Delete().

* 📦 NOTA: El flag --no-spec indica que no se generen archivos de testing (.spec.ts) para este recurso.

!🔥 Este comando acelera el desarrollo inicial del CRUD permitiendo enfocarse en la lógica de negocio rápidamente.
*/
