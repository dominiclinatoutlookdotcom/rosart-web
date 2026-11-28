import js from '@eslint/js';
import globals from 'globals';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist', 'build', 'coverage', '.astro', 'node_modules', 'export', 'playwright-report', 'test-results'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    // Build-time and Node-run code: pages, lib, scripts, configs.
    languageOptions: { globals: { ...globals.node } },
  },
);
