export class Brand {

    id: string
    name: string
    createdAt: number
    updatedAt?: number
}


/*
! 🏷️ Entidad: Brand.entity.ts 🗂️

?🧩 ¿Qué es una entidad en NestJS?
*- Una **Entidad (Entity)** representa la estructura de un modelo de datos dentro de la aplicación.
*- Normalmente, se usa junto a un ORM como **TypeORM** o **Prisma** para mapear la entidad a una tabla en la base de datos.
*- Define las propiedades (campos) de la entidad y su configuración (columnas, relaciones, etc.).

?🎯 Propósito de este archivo:
*- Aquí definiremos la clase **Brand**, donde posteriormente se añadirán decoradores como @Entity(), @PrimaryGeneratedColumn(), @Column(), etc.
*- A futuro, cuando se configure la base de datos, esta clase será el vínculo directo entre el código de NestJS y la tabla **brands** en la DB.
*- Aunque por ahora está vacía, este archivo ya está listo para ser usado como entidad de dominio.

?🔍 Relación con DTOs:
*- El DTO define cómo se espera recibir o enviar la data (lo que el API "espera").
*- La Entidad define cómo se almacena esa data (lo que la base de datos necesita).

?📝 Cuando implementemos TypeORM:
*@Entity() // Decorador que marca la clase como entidad de BD
export class Brand {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;
}

?📦 En resumen:
*- Es una **clase de dominio**.
*- Se convierte en tabla de base de datos cuando usamos ORM.
*- Se pueden definir aquí relaciones (OneToMany, ManyToOne, etc.) con otras entidades como Cars.

*/
