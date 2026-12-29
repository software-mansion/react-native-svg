import { extractFeColorMatrix } from '../src/lib/extract/extractFilter';

const matrix = [
  0.33, 0.33, 0.33, 0, 0, 0.33, 0.33, 0.33, 0, 0, 0.33, 0.33, 0.33, 0, 0, 0, 0,
  0, 1, 0,
];

describe('extractFeColorMatrix values', () => {
  test.each([
    ['spaces', matrix.join(' ')],
    ['commas', matrix.join(',')],
    ['commas and spaces', matrix.join(', ')],
    ['spaces before commas', matrix.join(' , ')],
    [
      'commas in a row and line breaks between rows',
      `
        0.33,0.33,0.33,0,0
        0.33,0.33,0.33,0,0
        0.33,0.33,0.33,0,0
        0,0,0,1,0
      `,
    ],
  ])('reads a matrix separated by %s', (_, values) => {
    expect(extractFeColorMatrix({ type: 'matrix', values })).toEqual({
      type: 'matrix',
      values: matrix,
    });
  });

  test('keeps a single value', () => {
    expect(extractFeColorMatrix({ type: 'saturate', values: '0.2' })).toEqual({
      type: 'saturate',
      values: [0.2],
    });
  });

  test('returns no values for an empty string', () => {
    expect(extractFeColorMatrix({ values: '' })).toEqual({ values: [] });
  });
});
