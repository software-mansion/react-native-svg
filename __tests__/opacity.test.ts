import extractOpacity from '../src/lib/extract/extractOpacity';

describe('percentage opacity', () => {
  it.each(['50%', ' 50%', '50% ', '\t50%\n'])(
    'accepts surrounding whitespace in %p',
    (input) => {
      expect(extractOpacity(input)).toBe(0.5);
    }
  );
});
