import type { ReactElement, RefCallback } from 'react';
import * as React from 'react';
import renderer from 'react-test-renderer';
import Svg, {
  Circle,
  ClipPath,
  Ellipse,
  FeBlend,
  FeColorMatrix,
  FeComposite,
  FeFlood,
  FeGaussianBlur,
  FeMerge,
  FeOffset,
  Filter,
  ForeignObject,
  G,
  Image,
  Line,
  LinearGradient,
  Marker,
  Mask,
  Path,
  Pattern,
  Polygon,
  Polyline,
  RadialGradient,
  Rect,
  Symbol,
  Text,
  TextPath,
  TSpan,
  Use,
} from '../src';

interface RootHolder {
  root: unknown;
}

type RenderCase = [
  name: string,
  render: (value: number, ref: RefCallback<RootHolder>) => ReactElement,
];

const cases: RenderCase[] = [
  ['Svg', (n, ref) => <Svg ref={ref} width={n} height={n} />],
  [
    'Circle',
    (n, ref) => (
      <Svg>
        <Circle ref={ref} r={n} />
      </Svg>
    ),
  ],
  [
    'Ellipse',
    (n, ref) => (
      <Svg>
        <Ellipse ref={ref} rx={n} />
      </Svg>
    ),
  ],
  [
    'Rect',
    (n, ref) => (
      <Svg>
        <Rect ref={ref} width={n} />
      </Svg>
    ),
  ],
  [
    'Path',
    (n, ref) => (
      <Svg>
        <Path ref={ref} d={`M0 0L${n} ${n}`} />
      </Svg>
    ),
  ],
  [
    'Line',
    (n, ref) => (
      <Svg>
        <Line ref={ref} x2={n} />
      </Svg>
    ),
  ],
  [
    'Polygon',
    (n, ref) => (
      <Svg>
        <Polygon ref={ref} points={`0,0 ${n},${n}`} />
      </Svg>
    ),
  ],
  [
    'Polyline',
    (n, ref) => (
      <Svg>
        <Polyline ref={ref} points={`0,0 ${n},${n}`} />
      </Svg>
    ),
  ],
  [
    'G',
    (n, ref) => (
      <Svg>
        <G ref={ref} opacity={n / 100} />
      </Svg>
    ),
  ],
  [
    'Text',
    (n, ref) => (
      <Svg>
        <Text ref={ref} x={n}>
          a
        </Text>
      </Svg>
    ),
  ],
  [
    'TSpan',
    (n, ref) => (
      <Svg>
        <Text>
          <TSpan ref={ref} x={n}>
            a
          </TSpan>
        </Text>
      </Svg>
    ),
  ],
  [
    'TextPath',
    (n, ref) => (
      <Svg>
        <Text>
          <TextPath ref={ref} href="#p" startOffset={n}>
            a
          </TextPath>
        </Text>
      </Svg>
    ),
  ],
  [
    'TextPath (invalid href fallback)',
    (n, ref) => (
      <Svg>
        <Text>
          <TextPath ref={ref} href="invalid">
            {String(n)}
          </TextPath>
        </Text>
      </Svg>
    ),
  ],
  [
    'Use',
    (n, ref) => (
      <Svg>
        <Use ref={ref} href="#p" width={n} />
      </Svg>
    ),
  ],
  [
    'Image',
    (n, ref) => (
      <Svg>
        <Image
          ref={ref}
          width={n}
          href={{ uri: 'https://example.com/a.png' }}
        />
      </Svg>
    ),
  ],
  [
    'Symbol',
    (n, ref) => (
      <Svg>
        <Symbol ref={ref} id={`s${n}`} />
      </Svg>
    ),
  ],
  [
    'LinearGradient',
    (n, ref) => (
      <Svg>
        <LinearGradient ref={ref} id="lg" x2={n} />
      </Svg>
    ),
  ],
  [
    'RadialGradient',
    (n, ref) => (
      <Svg>
        <RadialGradient ref={ref} id="rg" r={n} />
      </Svg>
    ),
  ],
  [
    'Pattern',
    (n, ref) => (
      <Svg>
        <Pattern ref={ref} id="pt" width={n} />
      </Svg>
    ),
  ],
  [
    'Mask',
    (n, ref) => (
      <Svg>
        <Mask ref={ref} id="mk" width={n} />
      </Svg>
    ),
  ],
  [
    'Marker',
    (n, ref) => (
      <Svg>
        <Marker ref={ref} id="mr" markerWidth={n} />
      </Svg>
    ),
  ],
  [
    'ClipPath',
    (n, ref) => (
      <Svg>
        <ClipPath ref={ref} id={`cp${n}`} />
      </Svg>
    ),
  ],
  [
    'ForeignObject',
    (n, ref) => (
      <Svg>
        <ForeignObject ref={ref} width={n} />
      </Svg>
    ),
  ],
  [
    'Filter',
    (n, ref) => (
      <Svg>
        <Filter ref={ref} id="fl" width={n} />
      </Svg>
    ),
  ],
  [
    'FeBlend',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeBlend ref={ref} width={n} />
        </Filter>
      </Svg>
    ),
  ],
  [
    'FeColorMatrix',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeColorMatrix ref={ref} width={n} />
        </Filter>
      </Svg>
    ),
  ],
  [
    'FeComposite',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeComposite ref={ref} width={n} />
        </Filter>
      </Svg>
    ),
  ],
  [
    'FeFlood',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeFlood ref={ref} width={n} />
        </Filter>
      </Svg>
    ),
  ],
  [
    'FeGaussianBlur',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeGaussianBlur ref={ref} stdDeviation={n} />
        </Filter>
      </Svg>
    ),
  ],
  [
    'FeMerge',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeMerge ref={ref} width={n} />
        </Filter>
      </Svg>
    ),
  ],
  [
    'FeOffset',
    (n, ref) => (
      <Svg>
        <Filter id="f">
          <FeOffset ref={ref} dx={n} />
        </Filter>
      </Svg>
    ),
  ],
];

describe('refMethod stability across re-renders', () => {
  test.each(cases)(
    '%s keeps root attached without null resets on re-render and clears it on unmount',
    (_name, renderElement) => {
      const warnSpy = jest
        .spyOn(console, 'warn')
        .mockImplementation(() => undefined);
      let instance: RootHolder | null = null;
      const captureRef: RefCallback<RootHolder> = (node) => {
        instance = node;
      };

      let tree!: renderer.ReactTestRenderer;
      renderer.act(() => {
        tree = renderer.create(renderElement(10, captureRef));
      });

      expect(instance).not.toBeNull();
      const holder = instance as unknown as RootHolder;
      expect(holder.root).toBeTruthy();

      const firstRoot = holder.root;
      let currentRoot = firstRoot;
      let writes = 0;

      Object.defineProperty(holder, 'root', {
        configurable: true,
        get: () => currentRoot,
        set: (next: unknown) => {
          writes += 1;
          currentRoot = next;
        },
      });

      renderer.act(() => {
        tree.update(renderElement(20, captureRef));
      });

      expect(writes).toBe(0);
      expect(holder.root).toBe(firstRoot);

      renderer.act(() => {
        tree.unmount();
      });

      expect(writes).toBe(1);
      expect(currentRoot).toBeNull();
      warnSpy.mockRestore();
    }
  );
});
