import type { ComponentType } from 'react';
import renderer from 'react-test-renderer';
import Svg, { Path } from '../src';
import { Svg as WebSvg } from '../src/elements.web';

jest.mock('react-native', () =>
  // react-native-web creates DOM elements with it
  Object.defineProperty(
    jest.requireActual('react-native'),
    'unstable_createElement',
    { value: jest.requireActual('react').createElement }
  )
);

const renderHost = (Component: ComponentType<object>, props: object) => {
  let tree!: renderer.ReactTestRenderer;
  renderer.act(() => {
    tree = renderer.create(
      <Component {...props}>
        <Path d="M0 0H10" />
      </Component>
    );
  });
  return tree.root.find(
    (node) =>
      typeof node.type === 'string' && /^(svg|RNSVGSvgView)/.test(node.type)
  );
};

describe('cacheKey', () => {
  test('reaches the native Svg', () => {
    const host = renderHost(Svg, { cacheKey: 'arrow' });
    expect(host.type).toBe('RNSVGSvgView');
    expect(host.props.cacheKey).toBe('arrow');
  });

  test('is not set on the native Svg by default', () => {
    expect(renderHost(Svg, {}).props.cacheKey).toBeUndefined();
  });

  test('does not reach the DOM on web', () => {
    const host = renderHost(WebSvg, { cacheKey: 'arrow', width: 24 });
    expect(host.type).toBe('svg');
    expect(host.props).toHaveProperty('width', 24);
    expect(host.props).not.toHaveProperty('cacheKey');
  });
});
