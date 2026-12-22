import js from '@eslint/js'
import react from 'eslint-plugin-react'
import hooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

export default [
  { ignores: ['dist', '.vite', 'node_modules'] },
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: { react, 'react-hooks': hooks },
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.browser, Buffer: 'readonly' }, parserOptions: { ecmaFeatures: { jsx: true } } },
    rules: {
      'react/jsx-uses-vars': 'error',
      'react/jsx-uses-react': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'no-unused-vars': 'off',
      'no-empty': 'off',
      'no-useless-escape': 'off',
      'no-prototype-builtins': 'off',
    },
  },
  {
    files: ['api/**/*.js', 'tests/**/*.js', 'eslint.config.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.node, fetch: 'readonly' } },
    rules: { 'no-unused-vars': 'off', 'no-empty': 'off' },
  },
  {
    // Cloudflare Worker: fetch/Request/Response/Headers/URL are runtime globals
    files: ['worker/**/*.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.serviceworker } },
    rules: { 'no-unused-vars': 'off', 'no-empty': 'off' },
  },
]
