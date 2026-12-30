import * as React from 'react';
import renderer from 'react-test-renderer';
import { SvgXml } from '../src';
import { extractFont } from '../src/lib/extract/extractText';

describe('font shorthand', () => {
  test.each([
    ['600 16px Arial', '600', '16px', 'normal', 'Arial'],
    ['450 16px Arial', '450', '16px', 'normal', 'Arial'],
    ['italic 700 1.5em/2 Georgia, serif', '700', '1.5em', 'italic', 'Georgia'],
    ['300 italic 16px "Open Sans"', '300', '16px', 'italic', 'Open Sans'],
    ['bolder 16px Arial', 'bolder', '16px', 'normal', 'Arial'],
    ['lighter 16px Arial', 'lighter', '16px', 'normal', 'Arial'],
    ['oblique 16px Arial', 'normal', '16px', 'oblique', 'Arial'],
    ['small-caps bold 16px Arial', 'bold', '16px', 'normal', 'Arial'],
  ])('parses %s', (font, fontWeight, fontSize, fontStyle, fontFamily) => {
    expect(extractFont({ font })).toEqual({
      fontWeight,
      fontSize,
      fontStyle,
      fontFamily,
    });
  });

  test.each([
    ['16px Arial', 'normal', '16px', 'normal', 'Arial'],
    ['bold 30px sans-serif', 'bold', '30px', 'normal', 'sans-serif'],
    ['italic bold 13px/2 serif', 'bold', '13px', 'italic', 'serif'],
    ['normal 16px Arial', 'normal', '16px', 'normal', 'Arial'],
  ])('still parses %s', (font, fontWeight, fontSize, fontStyle, fontFamily) => {
    expect(extractFont({ font })).toEqual({
      fontWeight,
      fontSize,
      fontStyle,
      fontFamily,
    });
  });

  it('lets individual font props win over the shorthand', () => {
    expect(
      extractFont({ font: '600 16px Arial', fontWeight: '300' })
    ).toMatchObject({ fontWeight: '300', fontSize: '16px' });
  });

  it('applies a numeric weight from an inline style', () => {
    let tree: renderer.ReactTestRenderer | undefined;
    renderer.act(() => {
      tree = renderer.create(
        <SvgXml
          xml={`<svg><text style="font: 600 16px Arial">Hi</text></svg>`}
        />
      );
    });
    expect(JSON.stringify(tree?.toJSON())).toContain(
      '"font":{"fontSize":"16px","fontWeight":"600","fontStyle":"normal","fontFamily":"Arial"}'
    );
  });
});
