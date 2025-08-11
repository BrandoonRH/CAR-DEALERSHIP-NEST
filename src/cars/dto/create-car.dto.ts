import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCarDTO {
  @IsNotEmpty({ message: 'La marca es requerido' })
  @IsString({ message: 'La marca debe ser un string' })
  readonly marca: string;
  @IsNotEmpty({ message: 'El Modelo es requerido' })
  @IsString({ message: 'El modelo debe ser un string' })
  readonly modelo: string;
}

/* 
! 🚗 CreateCarDTO (Data Transfer Object) 📝

*🎯 ¿Qué es un DTO?
?Un **DTO (Data Transfer Object)** es un objeto que define la forma (estructura) en la que la información debe viajar entre distintas capas de la aplicación (por ejemplo: desde el cliente hacia el backend).

*🔄 ¿Para qué sirve?
- Define claramente qué datos espera recibir una ruta (como un POST o PATCH).
- Permite validar y transformar automáticamente la información recibida.
- Ayuda a mantener el código limpio y evitar datos no deseados o mal formateados.

*👀 ¿Por qué se recomienda que sea una CLASE y no una INTERFAZ?
1️⃣ Los **decoradores** de validación (como @IsString(), @IsNotEmpty(), etc.) solo funcionan sobre CLASES.
2️⃣ NestJS utiliza **Reflect Metadata** para aplicar Pipes de validación, lo cual requiere clases.
3️⃣ Las interfaces solo existen en tiempo de compilación de TypeScript, pero no en tiempo de ejecución de JavaScript (y Nest necesita la clase en tiempo de ejecución para validar).

*⚠️ IMPORTANTE:
- Se recomienda que las propiedades sean **readonly** para mantener la inmutabilidad.
- Posteriormente se añadirán decoradores como @IsString(), @IsNotEmpty() para validar.

🧩 EJEMPLO DE USO:
@Post()
create(@Body() createCarDto: CreateCarDTO) {
    return this.carsService.createCar(createCarDto);
}

*/

/*
! 🛡️ Validación de DTOs en NestJS con ValidationPipe 🔍

Para validar automáticamente la data que recibimos en los DTOs, NestJS utiliza dos librerías externas muy potentes:

📦 Instalación:
npm install class-validator class-transformer

🧰 ¿Qué hacen estas librerías?
1️⃣ **class-validator**: Permite usar decoradores como @IsString(), @IsNotEmpty(), @IsInt(), etc., para validar las propiedades de las clases.
2️⃣ **class-transformer**: Se encarga de transformar los datos que llegan como JSON plano a instancias de clases (necesario para que class-validator funcione correctamente).

🚦 ¿Cómo se activa la validación en Nest?
- Se debe utilizar el **ValidationPipe**.
- Este Pipe se encarga de transformar y validar automáticamente los datos que llegan al Backend contra el DTO.

🔥 Formas de aplicar ValidationPipe:
1️⃣ De forma global (en main.ts):
app.useGlobalPipes(new ValidationPipe());

2️⃣ De forma local en un controlador o ruta específica:
@UsePipes(ValidationPipe)
@Post()
create(@Body() createCarDto: CreateCarDTO) {
    return this.carsService.createCar(createCarDto);
}

🔑 TIP:
- Al usar @UsePipes(ValidationPipe), cualquier dato que no cumpla con la validación definida en el DTO será rechazado con un error 400.
- Es mejor mantener la validación GLOBAL (en main.ts) y no hacerlo en cada controlador, pero aquí lo veremos por ruta para entender el flujo.

*/
