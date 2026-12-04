import renderer from 'react-test-renderer';
import { Pattern, Rect } from '../src';

const renderPattern = (props?: object) => {
  let tree!: renderer.ReactTestRenderer;
  renderer.act(() => {
    tree = renderer.create(
      <Pattern id="p" {...props}>
        <Rect width="10" height="10" fill="black" />
      </Pattern>
    );
  });
  return tree.root.findAll((node) => String(node.type) === 'RNSVGPattern');
};

describe('Pattern sizing', () => {
  test('defaults width and height to zero when they are not written', () => {
    const patterns = renderPattern();

    expect(patterns).toHaveLength(1);
    expect(patterns[0].props.width).toBe(0);
    expect(patterns[0].props.height).toBe(0);
  });

  test('keeps the unwritten dimension at zero', () => {
    const widthOnly = renderPattern({ width: '20%' });
    const heightOnly = renderPattern({ height: 30 });

    expect(widthOnly[0].props.width).toBe('20%');
    expect(widthOnly[0].props.height).toBe(0);
    expect(heightOnly[0].props.width).toBe(0);
    expect(heightOnly[0].props.height).toBe(30);
  });

  test('passes written width and height through unchanged', () => {
    const patterns = renderPattern({ width: '20%', height: 30 });

    expect(patterns).toHaveLength(1);
    expect(patterns[0].props.width).toBe('20%');
    expect(patterns[0].props.height).toBe(30);
  });
});
