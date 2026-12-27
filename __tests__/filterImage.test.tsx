import * as React from 'react';
import renderer, { act } from 'react-test-renderer';
import { FeMergeNode } from '../src';
import { FilterImage, Filters } from '../src/filter-image';
import { parse } from '../src/filter-image/extract/extractFiltersString';

const dropShadow = (
  dx: number,
  dy: number,
  stdDeviation: number,
  floodColor: string
) => [
  { name: 'feGaussianBlur', in: 'SourceAlpha', stdDeviation },
  { name: 'feOffset', dx, dy, result: 'offsetblur' },
  { name: 'feFlood', floodColor },
  { name: 'feComposite', in2: 'offsetblur', operator: 'in' },
  {
    name: 'feMerge',
    children: [
      { name: 'feMergeNode' },
      { name: 'feMergeNode', in: 'SourceGraphic' },
    ],
  },
];

describe('CSS filter parser', () => {
  test.each([
    ['drop-shadow(4px 6px 2px #f00)', dropShadow(4, 6, 2, '#f00')],
    ['drop-shadow(4px 6px 2px red)', dropShadow(4, 6, 2, 'red')],
    ['drop-shadow(4px 6px red)', dropShadow(4, 6, 0, 'red')],
    ['drop-shadow(0 0 red)', dropShadow(0, 0, 0, 'red')],
    [
      'drop-shadow(4px 6px rgb(255, 0, 0))',
      dropShadow(4, 6, 0, 'rgb(255, 0, 0)'),
    ],
    [
      'drop-shadow(4px 6px rgba(0, 0, 0, 0.5))',
      dropShadow(4, 6, 0, 'rgba(0, 0, 0, 0.5)'),
    ],
    ['drop-shadow(red 4px 6px 2px)', dropShadow(4, 6, 2, 'red')],
    ['drop-shadow(red 4px 6px)', dropShadow(4, 6, 0, 'red')],
  ])('%s', (filter, expected) => {
    expect(parse(filter)).toEqual(expected);
  });

  test('keeps the order of a drop-shadow and other filters', () => {
    const blur = { name: 'feGaussianBlur', stdDeviation: 1 };
    const shadow = dropShadow(4, 6, 2, 'red');

    expect(parse('drop-shadow(4px 6px 2px red) blur(1px)')).toEqual([
      ...shadow,
      blur,
    ]);
    expect(parse('blur(1px) drop-shadow(4px 6px 2px red)')).toEqual([
      blur,
      ...shadow,
    ]);
  });

  test.each([
    ['hue-rotate(90deg)', 90],
    ['hue-rotate(100grad)', 90],
    ['hue-rotate(0.25turn)', 90],
    ['hue-rotate(3.141592653589793rad)', 180],
    ['hue-rotate(0)', 0],
  ])('%s', (filter, degrees) => {
    expect(parse(filter)).toEqual([
      { name: 'feColorMatrix', type: 'hueRotate', values: [degrees] },
    ]);
  });
});

describe('FilterImage', () => {
  const renderFilter = (filter: string | Filters) => {
    let tree = {} as renderer.ReactTestRenderer;
    act(() => {
      tree = renderer.create(
        <FilterImage
          source={{ uri: 'https://example.com/image.png' }}
          style={{ width: 100, height: 100, filter }}
        />
      );
    });
    const [filterElement] = tree.root.findAll(
      (node) => (node.type as unknown) === 'RNSVGFilter'
    );
    return filterElement.children.map((child) => {
      const [host] = (child as renderer.ReactTestInstance).findAll(
        (node) => typeof node.type === 'string'
      );
      return host;
    });
  };

  test.each([
    'drop-shadow(4px 6px 2px red)',
    'blur(1px) drop-shadow(4px 6px 2px red)',
  ])('renders every primitive of %s', (filter) => {
    const primitives = renderFilter(filter).slice(-5);

    expect(primitives.map(({ type }) => type)).toEqual([
      'RNSVGFeGaussianBlur',
      'RNSVGFeOffset',
      'RNSVGFeFlood',
      'RNSVGFeComposite',
      'RNSVGFeMerge',
    ]);
    expect(primitives[4].props.nodes).toEqual(['', 'SourceGraphic']);
  });

  test('keeps React elements passed as children in the filters prop', () => {
    const filters = [
      {
        name: 'feMerge',
        children: [<FeMergeNode key="source" in="SourceGraphic" />],
      },
    ] as unknown as Filters;

    expect(renderFilter(filters)[0].props.nodes).toEqual(['SourceGraphic']);
  });
});
