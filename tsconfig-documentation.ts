/*
 * ╭────────────────────────────────────────────────────────────────────────────╮
 ! │ ⚙️ TypeScript Configuration (tsconfig.json & tsconfig.build.json)          │
 * ╰────────────────────────────────────────────────────────────────────────────╯
 * 
 * tsconfig.json — Configuración principal del compilador TypeScript.
 * tsconfig.build.json — Extiende el tsconfig.json y define qué archivos incluir/excluir al compilar.
 * 
 * ─────────────────────────────────────────────────────────────────────────────
 ! 📝 tsconfig.json — Configuración general para desarrollo y build
 * ─────────────────────────────────────────────────────────────────────────────
 */

/* {
   * "compilerOptions": {
      "module": "nodenext",  📦 Sistema de módulos Node.js moderno (ESM)
      "moduleResolution": "nodenext",  🔍 Resuelve los imports usando la lógica de Node.js (nodenext)
      "resolvePackageJsonExports": true,  📦 Respeta los "exports" definidos en package.json de los paquetes
  
      "esModuleInterop": true,  🔄 Permite importar módulos CommonJS como si fueran ESModules (import fs from 'fs')
      "isolatedModules": true,  🧩 Compila cada archivo como módulo aislado (útil para herramientas como Babel)
      "declaration": true,  📄 Genera archivos .d.ts (declaraciones de tipos) en la compilación
      "removeComments": true,  🧹 Elimina comentarios en el código compilado (.js)
  
      "emitDecoratorMetadata": true,  🏷️ Añade metadata para los decoradores (requerido por NestJS)
      "experimentalDecorators": true,  ✨ Habilita el uso de decoradores (experimental en TypeScript)
  
      "allowSyntheticDefaultImports": true,  ✅ Permite importar default incluso si el módulo no lo exporta
      "target": "ES2023",  🎯 Versión de ECMAScript a la que se transpilara el código (ES2023 en este caso)
  
      "sourceMap": true,  🗺️ Genera archivos .map para debugging (permite ver código TS en DevTools)
      "outDir": "./dist",  📂 Carpeta de salida al compilar (todo el código compilado irá a /dist)
  
      "baseUrl": "./",  📁 Define la raíz para resolver paths relativos
      "incremental": true,  🧠 Guarda información de la compilación previa (acelera futuras compilaciones)
      "skipLibCheck": true,  🚫 No valida archivos .d.ts de node_modules (acelera la compilación)
  
      "strictNullChecks": true,  🔒 No permite asignar null o undefined a variables sin que lo indiques
      "forceConsistentCasingInFileNames": true,  🔠 Enforcea el uso de mayúsculas/minúsculas consistente en los imports
      "noImplicitAny": false,  ❌ Permite usar any sin forzar tipado explícito (¡útil en prototipos!)
      "strictBindCallApply": false,  ⚠️ Desactiva validación estricta de argumentos en bind, call, apply
      "noFallthroughCasesInSwitch": false  ⚠️ Permite que un case de switch no termine con break/return (no lanza warning)
    }
  } */
  
  /*
   * ─────────────────────────────────────────────────────────────────────────────
   * 📝 tsconfig.build.json — Configuración específica para la compilación (Build)
   * ─────────────────────────────────────────────────────────────────────────────
   */
  
  /* {
    "extends": "./tsconfig.json",  🔗 Hereda toda la configuración del tsconfig.json principal
    "exclude": [
      "node_modules",  🚫 No compilar las dependencias externas
      "test",          🚫 Ignora carpeta de pruebas
      "dist",          🚫 Ignora la carpeta de salida (no queremos que vuelva a compilar archivos generados)
      "**spec.ts"    🚫 Ignora archivos de pruebas unitarias (*.spec.ts)
    ]
  } */
  
  /*
   * ─────────────────────────────────────────────────────────────────────────────
   ! 🧠 Conceptos Clave:
   * ─────────────────────────────────────────────────────────────────────────────
   * 
   * - tsconfig.json:
   *   Es el archivo principal donde defines cómo se comportará TypeScript en tu proyecto.
   *   Sirve tanto para desarrollo como para compilación.
   * 
   * - tsconfig.build.json:
   *   Es un archivo auxiliar que extiende la configuración base, pero excluye archivos
   *   que no quieres incluir en la build final (tests, node_modules, dist, etc.)
   *   Generalmente es usado por herramientas como NestJS CLI en "nest build".
   * 
   * ─────────────────────────────────────────────────────────────────────────────
   ? 🧩 Clave para NestJS:
   * - "emitDecoratorMetadata" y "experimentalDecorators" son esenciales para que
   *   NestJS pueda utilizar los decoradores en clases, servicios, módulos, etc.
   * 
   * - El "incremental: true" hace más rápida la recompilación al guardar datos previos.
   * 
   * - En "exclude" de tsconfig.build.json se evita compilar archivos de pruebas
   *   y node_modules para generar un build limpio y optimizado.
   * 
   */
  
/*   
!   🔥 Puntos extra:
?   NestJS CLI utiliza automáticamente estos archivos al ejecutar nest build.
?   Si necesitas trabajar con path aliases (ej: @/services), tendrías que agregar "paths" en el compilerOptions.
?   El tsconfig.build.json es súper útil para mantener tu build final limpio y optimizado. */

