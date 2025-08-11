// @ts-check 
// ✅ Activa el chequeo de tipos en este archivo JavaScript con la ayuda de TypeScript

// 📦 Importación de las configuraciones y plugins necesarios para ESLint
import eslint from '@eslint/js'; // 🚀 ESLint base oficial
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended'; // 🎨 Integra Prettier con ESLint
import globals from 'globals'; // 🌍 Lista de variables globales conocidas (node, browser, jest, etc.)
import tseslint from 'typescript-eslint'; // 📦 Plugin oficial para TypeScript + ESLint

// 🔄 Exportamos la configuración de ESLint como módulo ESM (config avanzada)
export default tseslint.config(
  {
    // 🛑 Ignoramos el propio archivo de configuración ESLint para que no lo analice
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended, // ✅ Configuración recomendada básica de ESLint (JS puro)
  ...tseslint.configs.recommendedTypeChecked, // ✅ Reglas recomendadas para TypeScript con chequeo de tipos
  eslintPluginPrettierRecommended, // 🎨 Integra las reglas de Prettier en ESLint (formato + linting juntos)
  {
    languageOptions: {
      globals: {
        ...globals.node, // 🌍 Añade las variables globales de Node.js (require, process, etc.)
        ...globals.jest, // 🧪 Añade las globales de Jest (describe, test, expect, etc.)
      },
      sourceType: 'commonjs', // 📄 Define el tipo de módulo (CommonJS en este caso)
      parserOptions: {
        projectService: true, // 🚀 Habilita servicios de proyecto de TypeScript (analiza archivos del proyecto)
        tsconfigRootDir: import.meta.dirname, // 📂 Define el directorio raíz donde está el tsconfig.json
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off', // ❌ Permitir el uso de "any" (¡Úsalo con precaución!)
      '@typescript-eslint/no-floating-promises': 'warn', // ⚠️ Aviso si dejas Promesas sin await o manejo de errores
      '@typescript-eslint/no-unsafe-argument': 'warn' // ⚠️ Aviso si pasas argumentos que podrían ser inseguros
    },
  },
);
