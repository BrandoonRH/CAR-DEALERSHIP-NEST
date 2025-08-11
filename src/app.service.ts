import { Injectable } from '@nestjs/common';
// !🛠️ Importa el decorador @Injectable() para declarar esta clase como un Provider (Servicio inyectable) en NestJS.

// ?🧩 Servicio principal de la aplicación (AppService)
@Injectable()
export class AppService {
  // 🎯 Método público que retorna un string "Hello World!"
  getHello(): string {
    return 'Hello World!';
  }
}

/* 
!🧠 ¿Qué hace este servicio?
* Elemento	    ¿Qué hace?
* @Injectable()	Indica que esta clase puede ser inyectada en otros componentes (Controladores, otros Servicios, etc).
* AppService	  Clase que actúa como servicio. Aquí irá la lógica de negocio (en este ejemplo es simple).
* getHello()	  Método que devuelve el texto "Hello World!". Este método es usado por el controlador. */

/* 
*   🔄 Flujo Completo de la App Simple:
?   El cliente hace una petición HTTP GET a /.
?   El AppController recibe la solicitud y ejecuta getHello().
?   AppController llama al método getHello() de AppService.
?   AppService devuelve el string "Hello World!" al controlador.
?   El controlador retorna esta respuesta al cliente. 
*/