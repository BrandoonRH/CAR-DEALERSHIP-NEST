/*
 * ╭───────────────────────────────────────────────────────────────────────────╮
 ! │ 📦 Estructura Básica Inicial de un Proyecto NestJS                        │
 * ╰───────────────────────────────────────────────────────────────────────────╯
 * 
 * 📁 src/
 ? ├── main.ts               👉 Punto de entrada de la aplicación (Bootstrap)
 ? ├── app.module.ts         👉 Módulo raíz (Root Module)
 ? ├── app.controller.ts     👉 Controlador de ejemplo (maneja rutas HTTP)
 ? └── app.service.ts        👉 Servicio de ejemplo (lógica de negocio)
 
todo 📄 main.ts — Punto de entrada de la App
 * - Crea la aplicación Nest.
 * - Se encarga de arrancar el servidor.
 * - Puedes configurar middlewares globales, validaciones, etc.
 * 
todo 📄 app.module.ts — El Módulo Raíz
 * - Es donde se registran todos los módulos, controladores y servicios de la app.
 * - Decorado con @Module, define las partes que Nest debe cargar.
 * 
todo 📄 app.controller.ts — Primer Controlador
 * - Define rutas HTTP y sus métodos (GET, POST, etc).
 * - Decorado con @Controller() y @Get(), @Post(), etc.
 * 
todo 📄 app.service.ts — Primer Servicio
 * - Contiene la lógica de negocio (clase inyectable con @Injectable()).
 * - Es llamado desde los controladores.
 * 
todo 📁 test/
 * - Contiene archivos base para escribir pruebas unitarias y de integración.
 * 
todo 📄 package.json
 * - Gestor de dependencias y scripts de ejecución.
 * 
 * 🎉 Esta estructura inicial se basa en el principio de modularidad,
 *    donde puedes seguir creando módulos para agrupar lógica específica.
 * 
 * 🚀 Al ejecutar 'npm run start', Nest arrancará desde main.ts, cargará
 *    AppModule y conectará controladores y servicios.
 */
