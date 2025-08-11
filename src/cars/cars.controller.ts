import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDTO } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Controller('cars')
// 🛣️ Establece el prefijo '/cars' para todas las rutas de este controlador.
/* @UsePipes(ValidationPipe) Aplicar la validación solo en este controlador */
export class CarsController {
  constructor(private readonly carsService: CarsService) {}
  // 🧠 Inyección de dependencias del servicio CarsService.

  @Get()
  getAllCars() {
    // 🚗 Ruta GET /cars
    return this.carsService.getAllCars();
  }

  @Post()
  /* @UsePipes(ValidationPipe) Applicar la validación solo en esta ruta */
  create(@Body() createCarDto: CreateCarDTO) {
    return this.carsService.createCar(createCarDto);
  }

  @Get(':id')
  getCarById(
    @Param(
      'id',
      new ParseUUIDPipe({
        version: '4',
        exceptionFactory(errors) {
          return new BadRequestException('El id no es válido'); //Personalizar el mensaje de error
          /* 🧠 TIP PRO:
      puedes crear un CustomParseUUIDPipe que extienda ParseUUIDPipe y ya venga con el mensaje modificado. */
        },
      }),
    )
    id: string,
  ) {
    //Cambiamos de ParseIntPipe a  ParseUUIDPipe por que implementamos librería UUID
    // 🚗 Ruta GET /cars/:id
    // 🎯 @Param('id', ParseIntPipe): Obtiene el parámetro 'id' de la URL y lo transforma a number usando ParseIntPipe.
    return this.carsService.getCarById(id);
  }

  @Patch(':id')
  updateCar(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateCarDto: UpdateCarDto,
  ) {
    return this.carsService.updateCar(id, updateCarDto); 
  }

  @Delete(':id')
  deleteCar(@Param('id', ParseUUIDPipe) id: string) {
    this.carsService.deleteCar(id);
  }
}

/* 
!🧩 Pipes en NestJS (ParseIntPipe)
?Elemento    	¿Qué es?        	                                                                          ¿Para qué sirve?
*Pipes     	Son clases que transforman y validan datos antes de que lleguen a tu método del controlador.	Ej: Validar que un parámetro sea un número, o transformar un string a boolean.

*ParseIntPipe	Es un pipe pre-construido en NestJS.	                                                        Transforma el parámetro recibido (que viene como string) a number. Si no puede convertirlo, lanza una excepción BadRequest. 
*/

/* 
! 🌐 DECORADORES HTTP EN NESTJS 🚀

? NestJS utiliza decoradores como @Get, @Post, @Patch, @Put, @Delete, etc.,
? para mapear rutas HTTP a métodos dentro de los controladores.

*Cada decorador representa un método HTTP:

*📥 @Post()    → Maneja solicitudes HTTP POST (Crear un recurso)
*📤 @Get()     → Maneja solicitudes HTTP GET (Obtener recursos)
*📝 @Put()     → Maneja solicitudes HTTP PUT (Actualizar totalmente un recurso)
*🔧 @Patch()   → Maneja solicitudes HTTP PATCH (Actualizar parcialmente un recurso)
*❌ @Delete()  → Maneja solicitudes HTTP DELETE (Eliminar un recurso)

! 🧠 FUNCIONAMIENTO:
? 1️⃣ El cliente realiza una solicitud HTTP (Ej: GET /cars).
? 2️⃣ NestJS intercepta la solicitud y busca el método del controlador que tenga el decorador correspondiente.
? 3️⃣ Ejecuta el método y retorna la respuesta.

!🎯 EJEMPLOS:
*@Get()                → GET /cars
*@Post()               → POST /cars
*@Get(':id')           → GET /cars/10
*@Patch(':id')         → PATCH /cars/10
*@Delete(':id')        → DELETE /cars/10

!⚠️ Detalles importantes:
- Puedes usar parámetros dinámicos en la ruta usando ':param'.
- Si no defines ruta dentro del decorador, tomará la ruta del @Controller.
  Ej: @Controller('cars') + @Get() → GET /cars
- Puedes tener múltiples métodos con el mismo decorador pero rutas distintas.

🧩 COMBINACIÓN CON PIPES, GUARDS, INTERCEPTORS:
- Estos decoradores trabajan en conjunto con Pipes (validación), Guards (autenticación/autorización), Interceptors (transformación de respuestas, logging, etc).

*/

/* 
! 🧩 DECORADORES DE PARÁMETROS EN NESTJS 🚀

? NestJS ofrece decoradores especiales para acceder a los datos en la solicitud HTTP directamente en los argumentos de los métodos del controlador.

*📦 PRINCIPALES DECORADORES DE PARÁMETROS:

*🛣️ @Param() → Obtiene parámetros de la URL (rutas dinámicas)
   Ej: GET /cars/10 → @Param('id') id: string

*📨 @Body() → Obtiene el cuerpo de la solicitud (JSON enviado por el cliente)
   Ej: POST /cars → @Body() createCarDto: CreateCarDto

*❓ @Query() → Obtiene parámetros de consulta (query strings)
   Ej: GET /cars?color=red → @Query('color') color: string

*📬 @Headers() → Obtiene encabezados HTTP específicos
   Ej: @Headers('authorization') token: string

*🗃️ @Req() → Acceso completo al objeto Request (req)
   Ej: @Req() request: Request

*📤 @Res() → Acceso completo al objeto Response (res)
   Ej: @Res() response: Response

*⚙️ @Ip() → Obtiene la IP del cliente
   Ej: @Ip() clientIp: string

*🔑 @Session() → Obtiene la sesión (si tienes sesiones activadas)
   Ej: @Session() session: Record<string, any>

!🎯 EJEMPLOS:
@Get(':id')
getCar(@Param('id') id: string) {
    return `Car ID: ${id}`;
}

@Post()
createCar(@Body() createCarDto: CreateCarDto) {
    return createCarDto;
}

@Get()
getCars(@Query('color') color: string) {
    return `Filtering cars by color: ${color}`;
}

!⚠️ NOTA IMPORTANTE:
- Es recomendable usar DTOs con @Body() para validar datos de entrada.
- Si necesitas acceso al objeto completo de la petición o respuesta, usa @Req() y @Res(), pero NestJS recomienda trabajar de forma declarativa (evitar manipular res directamente).
- Puedes combinar Pipes en estos decoradores (Ej: @Param('id', ParseIntPipe))

*/

/* 
! 🆔 ParseUUIDPipe en NestJS 🔍

*El **ParseUUIDPipe** es un Pipe incorporado en NestJS que valida y transforma un parámetro de tipo **UUID (Universally Unique Identifier)**.

?🎯 ¿Para qué sirve?
- Asegura que el valor recibido en un parámetro sea un UUID válido.
- Si no es un UUID válido, automáticamente lanzará una excepción **400 Bad Request**.
- Evita validar manualmente el formato UUID en cada ruta.

?📘 Ejemplo de uso:
@Get(':id')
getUser(@Param('id', ParseUUIDPipe) id: string) {
    return `Usuario con ID: ${id}`;
}

?⚠️ Detalles importantes:
- Si el ID recibido no tiene el formato de UUID válido, NestJS lanzará una excepción.
- Puedes especificar la versión de UUID (v1 o v4) con opciones:
  Ej: @Param('id', new ParseUUIDPipe({ version: '4' }))

?🛡️ Buenas prácticas:
- Úsalo en rutas donde el identificador debe ser un UUID.
- Es mejor que un simple ParseIntPipe para IDs complejos.

?🔎 Ejemplo con opciones:
@Get(':id')
findOne(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {
    return this.service.findOneByUUID(id);
}

*/
