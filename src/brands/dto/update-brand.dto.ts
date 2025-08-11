import { PartialType } from '@nestjs/mapped-types';
import { CreateBrandDto } from './create-brand.dto';

export class UpdateBrandDto extends PartialType(CreateBrandDto) {}


/*
! 🧩 PartialType — DTO para Actualización (PATCH) 🚀

?🎯 ¿Qué es PartialType?
*- **PartialType()** es un helper que proporciona NestJS a través del paquete **@nestjs/mapped-types**.
*- Sirve para **heredar las propiedades de otro DTO**, pero haciendo que todas las propiedades sean **opcionales** automáticamente.
*- Se utiliza comúnmente en los **DTOs de Update (PATCH)** donde no es obligatorio recibir todos los campos.

?🛠️ ¿Cómo funciona aquí?
export class UpdateBrandDto extends PartialType(CreateBrandDto) {}
*- Heredamos todas las propiedades de **CreateBrandDto**.
*- Pero en este caso, NestJS automáticamente transforma todas las propiedades a opcionales, aplicando el decorador @IsOptional() internamente.
*- Esto evita duplicar código y mantiene sincronía con CreateBrandDto. Si se añade un nuevo campo al Create, automáticamente estará reflejado en Update.

?🔑 Importante:
*- **PATCH ≠ PUT** ➡️ PATCH actualiza parcialmente (PartialType), PUT suele requerir todo el objeto.
*- PartialType no solo hereda las propiedades, sino también las reglas de validación definidas (decoradores de class-validator).

?⚡ Alternativa:
*- Existe también **PickType()** y **OmitType()** para crear DTOs personalizados seleccionando o excluyendo campos específicos.

!   📦 En resumen:
*   PartialType ayuda a cumplir el principio DRY (Don't Repeat Yourself) al generar versiones "parciales" de DTOs existentes.
Crear servicio SEED para cargar datos
*/
