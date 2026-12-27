/** @type {import('jest').Config} */
export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests/js'],
  testMatch: ['**/*.test.js'],
  globalSetup: '<rootDir>/tests/js/globalSetup.mjs',
  collectCoverageFrom: ['resources/js/**/*.js'],
  coverageDirectory: 'coverage/js',
};
