
/* 
!🧠 ¿Qué es el nest-cli.json?
Es el archivo de configuración del NestJS CLI.
Define rutas, opciones de compilación, colecciones de schematics, etc.
Permite personalizar cómo se comporta el CLI al generar o compilar proyectos.
 */

/* {
    "$schema": "https://json.schemastore.org/nest-cli",
     🧩 Esquema JSON que valida la estructura de este archivo (autocompletado en editores)
  
    "collection": "@nestjs/schematics",
    🏗️ Indica qué colección de "schematics" (generadores de código) utilizará el CLI de NestJS
     En este caso, la oficial de NestJS (@nestjs/schematics)
  
    "sourceRoot": "src",
     📂 Carpeta raíz donde está el código fuente de la aplicación.
     El CLI de Nest (cuando generas controladores, servicios, módulos, etc.) usará esta ruta como base.
  
    "compilerOptions": {
      "deleteOutDir": true
       🧹 Cuando ejecutes el comando de build (nest build), se eliminará automáticamente la carpeta /dist antes de compilar.
       Evita que queden archivos viejos o basura en el directorio de salida.
    }
  }
   */

  /* 
  !🔥 Clave:
  *Si en el futuro cambias el nombre de tu carpeta src/ a otra (por ejemplo: app/), debes actualizar aquí el sourceRoot.
  *Los schematics son plantillas de código para generar controladores, módulos, servicios, etc. (por eso el collection es importante). */