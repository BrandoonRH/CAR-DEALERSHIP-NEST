import { Module } from '@nestjs/common';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';

@Module({
  exports: [CarsService], // 👈🏽 🔓 Exportamos CarsService para que pueda ser usado fuera de este módulo.
  controllers: [CarsController], // 🎯 Define qué controladores forman parte de este módulo.
  providers: [CarsService] // 🛠️ Los servicios (providers) disponibles dentro del módulo.
  //! exports: Le dice a Nest que este provider (CarsService) estará disponible para otros módulos que lo importen.
  //! TODOS LOS SERVICIOS SON PROVIDERS, PERO NO TODOS LOS PROVIDERS SON SERVICIOS ✍🏽🚫
})
export class CarsModule {}
// 📦 Exporta el módulo CarsModule para que pueda ser importado en otros módulos.


/* 
!🔥 Resumen Rápido:
*Módulo (CarsModule) → Agrupa el controlador y servicio de Cars.

*Controlador (CarsController) → Define las rutas HTTP y recibe las peticiones.

*Servicio (CarsService) → Contiene la lógica de negocio y es inyectado en el controlador.

*Pipes (ParseIntPipe) → Transforma el parámetro 'id' a número.

*Exception Filters (NotFoundException) → Maneja errores cuando no se encuentra un carro.
 
*/