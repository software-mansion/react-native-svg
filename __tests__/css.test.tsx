import * as React from 'react';
import renderer from 'react-test-renderer';
import { parse } from '../src/ReactNativeSVG';
import { SvgCss, inlineStyles } from '../src/css';

const xml = `<?xml version="1.0" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg xmlns="http://www.w3.org/2000/svg" version="1.1"
     width="100%" height="100%" viewBox="0 0 1000 500">
  <defs>
    <style type="text/css">
      /* tag selector */
      rect {
        stroke: blue;
        fill: yellow
      }

      /* class selector */
      .redbox { fill: red; }

      /* multiple selectors */
      g .class-1, g .class-2 {
        stroke-width: 16
      }

      /* two classes */
      .class-2.transparent {
        fill-opacity: 0.3;
      }

      /* Commented out
      rect {
        fill: black;
      }
      */
    </style>
  </defs>
  <g>
    <rect class="redbox class-1" x="100" y="0" width="1000" height="200" />
  </g>
  <g>
    <rect class="redbox class-2 transparent" x="100" y="350" width="750" height="200" />
  </g>
</svg>`;

test('inlines styles', () => {
  const ast = parse(xml, inlineStyles);
  expect(ast).toMatchSnapshot();
});

test('supports CSS in style element', async () => {
  let root: renderer.ReactTestRenderer | undefined;
  await renderer.act(async () => {
    root = renderer.create(<SvgCss xml={xml} />);
  });
  expect(root?.toJSON()).toMatchSnapshot();
});

test('resolves CSS variables in style rules and inline styles', () => {
  const ast = parse(
    `<svg viewBox="0 0 10 10">
      <style>
        :root { --brand: #ff0000; }
        .icon { fill: var(--brand); stroke: var(--missing, #0000ff); }
      </style>
      <path class="icon" d="M0 0h10v10z" />
      <path style="fill: var(--brand)" d="M0 0h10v10z" />
      <path class="icon" style="fill: var(--brand)" d="M0 0h10v10z" />
    </svg>`,
    inlineStyles
  );

  const styles = React.Children.toArray(ast?.children as React.ReactNode)
    .filter((child) => React.isValidElement<{ d?: string }>(child))
    .filter((child) => child.props.d)
    .map((child) => (child.props as { style?: object }).style);
  expect(styles).toEqual([
    { fill: '#ff0000', stroke: '#0000ff' },
    { fill: '#ff0000' },
    { fill: '#ff0000', stroke: '#0000ff' },
  ]);
});
