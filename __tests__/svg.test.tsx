import renderer from 'react-test-renderer';
import { Rect, Svg, type SvgProps } from '../src/ReactNativeSVG';

function renderNestedSvg(transform?: SvgProps['transform']) {
  let tree!: renderer.ReactTestRenderer;
  renderer.act(() => {
    tree = renderer.create(
      <Svg width={100} height={100}>
        <Svg x={20} y={30} width={50} height={50} transform={transform}>
          <Rect width={10} height={10} />
        </Svg>
      </Svg>
    );
  });
  return tree.root.findAll((node) => String(node.type) === 'RNSVGSvgView');
}

test('applies x and y as native view translations on the nested SVG', () => {
  const views = renderNestedSvg();

  expect(views).toHaveLength(2);
  expect(views[0].props.transform).toBeUndefined();
  expect(views[1].props.transform).toEqual([
    { translateX: 20 },
    { translateY: 30 },
  ]);
});

test('preserves the nested SVG transform after applying x and y', () => {
  const [, nested] = renderNestedSvg([{ scale: 2 }]);

  expect(nested.props.transform).toEqual([
    { translateX: 20 },
    { translateY: 30 },
    { scale: 2 },
  ]);
});
