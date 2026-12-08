const browserGlobals = {
  alert: 'readonly',
  console: 'readonly',
  document: 'readonly',
  localStorage: 'readonly',
  setTimeout: 'readonly',
  window: 'readonly',
}

const testGlobals = {
  afterEach: 'readonly',
  describe: 'readonly',
  expect: 'readonly',
  test: 'readonly',
  vi: 'readonly',
}

export default [
  { ignores: ['dist/**', 'coverage/**', 'test-results/**', 'playwright-report/**'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: browserGlobals,
    },
    rules: {
      'no-console': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      eqeqeq: 'error',
      quotes: ['error', 'single'],
      semi: ['error', 'never'],
    },
  },
  {
    files: ['src/**/*.test.{js,jsx}'],
    languageOptions: { globals: testGlobals },
  },
]
