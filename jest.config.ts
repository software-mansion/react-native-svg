import { Config } from '@jest/types';

const config: Config.InitialOptions = {
  testPathIgnorePatterns: ['/node_modules/', '/apps/'],
  preset: 'react-native',
  // css-select (with its dependencies) and css-tree's self-contained build are ESM only.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|css-tree|css-select|css-what|boolbase|nth-check|domhandler|domutils|domelementtype|dom-serializer|entities)/)',
  ],
  verbose: true,
  globalSetup: '<rootDir>/e2e/setupJest.ts',
  globalTeardown: '<rootDir>/e2e/teardownJest.ts',
  modulePathIgnorePatterns: [
    'lib/typescript',
    'helpers.ts|globals.d.ts|setupJest.ts|teardownJest.ts',
  ],
  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        filename: 'report.html',
      },
    ],
  ],
};

export default config;
