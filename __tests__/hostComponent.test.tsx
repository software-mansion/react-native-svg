import type { ReactElement } from 'react';
import { cloneElement, createRef } from 'react';
import renderer, { act } from 'react-test-renderer';
import { Circle, FeFlood, FeMergeNode, Svg } from '../src';
import { HostComponent } from '../src/elements/HostComponent';

type HostElement = HostComponent<object> & {
  root: { setNativeProps: jest.Mock } | null;
};

const mount = (element: ReactElement) => {
  const ref = createRef<HostElement>();
  let tree!: renderer.ReactTestRenderer;
  act(() => {
    tree = renderer.create(cloneElement(element, { ref } as object), {
      createNodeMock: () => ({ setNativeProps: jest.fn() }),
    });
  });
  return { instance: ref.current as HostElement, tree };
};

const elements: [string, ReactElement, object][] = [
  ['Svg', <Svg />, { opacity: 0.5 }],
  ['Circle', <Circle />, { r: 5 }],
  ['FeFlood', <FeFlood />, { floodOpacity: 0.5 }],
];

describe.each(elements)('%s', (_name, element, nativeProps) => {
  test('passes setNativeProps to its native view', () => {
    const { instance } = mount(element);

    instance.setNativeProps(nativeProps);

    expect(instance).toBeInstanceOf(HostComponent);
    expect(instance.root?.setNativeProps).toHaveBeenCalledTimes(1);
    expect(instance.root?.setNativeProps).toHaveBeenCalledWith(nativeProps);
  });

  test('keeps setNativeProps bound to the instance', () => {
    const { instance } = mount(element);
    const { setNativeProps } = instance;

    setNativeProps(nativeProps);

    expect(instance.root?.setNativeProps).toHaveBeenCalledWith(nativeProps);
  });

  test('gives its native view to Animated', () => {
    const { instance } = mount(element);

    expect(instance.root).not.toBeNull();
    expect(instance.getNativeScrollRef()).toBe(instance.root);
  });

  test('ignores setNativeProps after unmount', () => {
    const { instance, tree } = mount(element);

    act(() => tree.unmount());

    expect(instance.root).toBeNull();
    expect(() => instance.setNativeProps(nativeProps)).not.toThrow();
  });
});

test('FeMergeNode updates its parent instead of a native view', () => {
  const parent = { forceUpdate: jest.fn() };
  const { instance } = mount(<FeMergeNode parent={parent as never} />);

  instance.setNativeProps({ in: 'blur' });

  expect(parent.forceUpdate).toHaveBeenCalledTimes(1);
});

test('the native view accepts native props that the element does not have', () => {
  const ref = createRef<Circle>();
  act(() => {
    renderer.create(<Circle ref={ref} />);
  });
  const matrix = [1, 0, 0, 1, 10, 20];

  ref.current?.root?.setNativeProps({ matrix });
  ref.current?.getNativeScrollRef()?.setNativeProps({ matrix });

  expect(ref.current?.root?.setNativeProps).toHaveBeenCalledTimes(2);
});
