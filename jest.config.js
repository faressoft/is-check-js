export default {
  testEnvironment: 'node',
  testMatch: [
    '**/test/**/*.test.js'
  ],
  collectCoverage: false,
  collectCoverageFrom: [
    'index.js',
    'lib/**/*.js'
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  verbose: true
};
