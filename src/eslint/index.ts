import { Linter } from 'eslint';
import eslintConfigPrettier from 'eslint-config-prettier';
import eslintPluginImport from 'eslint-plugin-import';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import tseslint from 'typescript-eslint';
/**
 * A shared ESLint configuration for Authial Passport strategies.
 * This configuration uses the new flat config format (ESLint 9+).
 * This configuration can be imported and used in other strategy packages.
 *
 * @type {import("eslint").Linter.FlatConfig[]}
 */
const config: Linter.FlatConfig[] = [
  {
    ignores: ['dist/**', 'node_modules/**', '*.config.js', 'pnpm-lock.yaml'],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      prettier: eslintPluginPrettier,
      import: eslintPluginImport,
    },
    settings: {
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      // TypeScript specific rules
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],

      // Import rules
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'import/no-unresolved': 'error',
      'import/no-duplicates': 'error',

      // General rules
      'no-console': 'warn',
      'prefer-const': 'error',
      semi: ['error', 'always'],

      // Prettier integration
      'prettier/prettier': 'error',
    },
  },
  eslintConfigPrettier,
];

export default config;
