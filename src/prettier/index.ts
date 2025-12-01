import { Options } from 'prettier';
/**
 * A shared Prettier configuration for Authial Passport strategies.
 * This configuration can be imported and used in other strategy packages.
 */
const config: Options = {
  semi: true,
  singleQuote: true,
  trailingComma: 'all',
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  arrowParens: 'always',
  endOfLine: 'lf',
};

export default config;
