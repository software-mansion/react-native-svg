import * as React from 'react';
import renderer from 'react-test-renderer';
import Svg, { Rect } from '../src/ReactNativeSVG';
import extractProps from '../src/lib/extract/extractProps';
import { idPattern } from '../src/lib/util';

test.each([
  ['#id'],
  ['url(#id)'],
  ["url('#id')"],
  ['url("#id")'],
  ['url( #id )'],
  ["url( '#id' )"],
])('reads the id from %s', (reference) => {
  expect(reference.match(idPattern)?.[1]).toBe('id');
});

test('does not change an id that contains a quote', () => {
  expect("#it's".match(idPattern)?.[1]).toBe("it's");
  expect("#id'".match(idPattern)?.[1]).toBe("id'");
});

test.each([["url('#id')"], ['url("#id")']])(
  'resolves %s in every prop that takes a reference',
  (reference) => {
    const props = {
      clipPath: reference,
      mask: reference,
      filter: reference,
      marker: reference,
    };
    expect(extractProps(props, {})).toMatchObject({
      clipPath: 'id',
      mask: 'id',
      filter: 'id',
      markerStart: 'id',
      markerMid: 'id',
      markerEnd: 'id',
    });
  }
);

test('passes a quoted clipPath to the native view without the quotes', () => {
  let root: renderer.ReactTestRenderer | undefined;
  renderer.act(() => {
    root = renderer.create(
      <Svg>
        <Rect width="10" height="10" clipPath="url('#id')" />
      </Svg>
    );
  });
  expect(
    root?.root.find((node) => (node.type as unknown) === 'RNSVGRect').props
      .clipPath
  ).toBe('id');
});
