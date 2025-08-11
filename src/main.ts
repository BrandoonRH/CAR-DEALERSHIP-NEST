import { NestFactory } from '@nestjs/core';
//* 🚀 NestFactory es una clase que se encarga de crear una instancia de tu aplicación NestJS.

import { AppModule } from './app.module';
// *📦 Importa el módulo raíz de la aplicación (AppModule), que contiene todos los demás módulos, controladores, servicios, etc.

// 🛡️ Importa ValidationPipe para aplicar validaciones automáticas a nivel global en la app
import { ValidationPipe } from '@nestjs/common';

//? 🏁 Función principal que arranca la aplicación
async function bootstrap() {

  //* 🏗️ Crea la instancia de la aplicación usando el módulo raíz AppModule
  const app = await NestFactory.create(AppModule);

  // 🛡️ Aplica validación global a todas las rutas usando ValidationPipe (valida y transforma automáticamente los datos recibidos en los controladores)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // ❌ Elimina automáticamente todas las propiedades que NO estén definidas en el DTO, Así, solo se aceptan los campos permitidos y se ignoran los extras
    forbidNonWhitelisted: true // 🚫🚧 Si el usuario envía propiedades que no están en el DTO, lanza un error 400 (en vez de solo ignorarlas)  Es útil para evitar que lleguen datos inesperados o maliciosos
  }));


  // ?🌐 Levanta el servidor en el puerto indicado en la variable de entorno PORT,
  //! si no existe, usará el puerto 3000 por defecto.
  await app.listen(process.env.PORT ?? 3000);

}

//? 🚀 Ejecuta la función bootstrap para arrancar la app
bootstrap();


/* 
!🧠 Explicación Rápida:
?   Elemento	                                ¿Qué hace?
*    NestFactory.create(AppModule)	          Crea la instancia de la aplicación a partir del módulo raíz.
*    app.listen(PORT)	                        Levanta el servidor HTTP y lo deja escuchando en el puerto indicado.
*    process.env.PORT ?? 3000	                Si existe una variable de entorno PORT, la usará; si no, arrancará en el puerto 3000 (operador nullish coalescing ??).
*    async/await	                            NestFactory.create() y app.listen() son métodos asíncronos, por lo que necesitas esperar a que terminen antes de continuar. 
*/