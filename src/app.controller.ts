// todo:  🔗📃 https://docs.nestjs.com/controllers


import { Controller, Get } from '@nestjs/common';
//? 🧩 Importa el decorador @Controller para declarar un controlador en NestJS.
//? 📥 Importa el decorador @Get para definir rutas HTTP GET.

import { AppService } from './app.service';
//? 🛠️ Importa el servicio AppService, que será inyectado en este controlador.

//? 🚦 Controlador principal de la aplicación
@Controller()
export class AppController {
  //* 🧠 Constructor donde se inyecta el servicio AppService
  //* NestJS inyectará automáticamente la instancia de AppService gracias a la inyección de dependencias.
  constructor(private readonly appService: AppService) {}

  //* 🌐 Ruta GET '/'
  //* Cuando un cliente haga una solicitud GET a la raíz del servidor, se ejecutará este método.
  @Get()
  getHello(): string {
    //* 🛠️ Llama al método getHello() del servicio y devuelve el resultado.
    return this.appService.getHello();
  }
}


/* 
!     🧠 ¿Qué hace este controlador?
?     Elemento	    ¿Qué hace?
*     @Controller()	Declara una clase como controlador. Al no poner ruta ('') actúa sobre la raíz /.
*     constructor()	Inyecta el servicio AppService dentro del controlador.
*     @Get()	      Define un endpoint HTTP GET en la ruta /.
*     getHello()	  Método que maneja la solicitud GET y retorna lo que devuelva el servicio. 
* */

/* 
!🚦 Flujo Básico:
*Llega una petición GET a /.
*Nest ejecuta el método getHello() del AppController.
*Este a su vez llama a appService.getHello() y devuelve la respuesta. */

/* 
!El comando para crear un Controlador en NestJS usando el CLI es:
nest g controller <nombre>
nest generate controller <nombre>
 */