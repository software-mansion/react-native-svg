import type { ReactNode } from 'react';
import renderer from 'react-test-renderer';
import Svg, { Defs, LinearGradient, RadialGradient, Stop } from '../src';
import extractGradient from '../src/lib/extract/extractGradient';

// Type-level checks: these are compiled by `yarn tsc`.
// SVG allows a gradient with a single <stop>, and gradients should accept
// ReactNode children the same way <G>, <ClipPath> or <Pattern> do.
export function LinearGradientHost({
  id,
  children,
}: {
  readonly id: string;
  readonly children: ReactNode;
}) {
  return <LinearGradient id={id}>{children}</LinearGradient>;
}

export function RadialGradientHost({
  id,
  children,
}: {
  readonly id: string;
  readonly children: ReactNode;
}) {
  return <RadialGradient id={id}>{children}</RadialGradient>;
}

const render = (gradient: ReactNode) => {
  let tree!: renderer.ReactTestRenderer;
  renderer.act(() => {
    tree = renderer.create(
      <Svg>
        <Defs>{gradient}</Defs>
      </Svg>
    );
  });
  return tree;
};

describe('gradient children', () => {
  it('renders a LinearGradient with a single Stop', () => {
    expect(() =>
      render(
        <LinearGradient id="a">
          <Stop offset="0" stopColor="red" />
        </LinearGradient>
      )
    ).not.toThrow();
  });

  it('renders a RadialGradient with a single Stop', () => {
    expect(() =>
      render(
        <RadialGradient id="a">
          <Stop offset="0" stopColor="red" />
        </RadialGradient>
      )
    ).not.toThrow();
  });

  it('renders gradients with two stops', () => {
    expect(() =>
      render(
        <>
          <LinearGradient id="a">
            <Stop offset="0" stopColor="red" />
            <Stop offset="1" stopColor="blue" />
          </LinearGradient>
          <RadialGradient id="b">
            <Stop offset="0" stopColor="red" />
            <Stop offset="1" stopColor="blue" />
          </RadialGradient>
        </>
      )
    ).not.toThrow();
  });

  it('renders ReactNode children passed through a host component', () => {
    expect(() =>
      render(
        <>
          <LinearGradientHost id="a">
            <Stop offset="0" stopColor="red" />
          </LinearGradientHost>
          <RadialGradientHost id="b">{null}</RadialGradientHost>
        </>
      )
    ).not.toThrow();
  });

  it('ignores children that are not elements', () => {
    const show = false as boolean;
    const gradient = extractGradient(
      {
        id: 'a',
        children: [
          show && <Stop key="hidden" offset="0" stopColor="green" />,
          null,
          undefined,
          'text',
          <Stop key="one" offset="0.5" stopColor="red" />,
        ],
      },
      null
    );

    expect(gradient?.children).toHaveLength(1);
    expect(gradient?.gradient).toHaveLength(2);
    expect(gradient?.gradient[0]).toBe(0.5);
  });

  it('returns no stops when there are no children', () => {
    expect(extractGradient({ id: 'a' }, null)?.gradient).toEqual([]);
    expect(
      extractGradient({ id: 'a', children: null }, null)?.gradient
    ).toEqual([]);
  });
});
