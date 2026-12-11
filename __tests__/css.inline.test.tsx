import { parse } from '../src/ReactNativeSVG';
import type { XmlAST } from '../src/ReactNativeSVG';
import { inlineStyles } from '../src/css';

type Serialized = {
  tag: string;
  props: Record<string, unknown>;
  children: Array<Serialized | string>;
};

function serialize(node: XmlAST): Serialized {
  return {
    tag: node.tag,
    props: node.props,
    children: node.children.map((child) =>
      typeof child === 'string' ? child : serialize(child)
    ),
  };
}

function inline(css: string, body: string) {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  let result: Serialized | undefined;
  try {
    parse(
      `<svg xmlns="http://www.w3.org/2000/svg"><style>${css}</style>${body}</svg>`,
      (doc) => {
        inlineStyles(doc);
        result = serialize(doc);
        return doc;
      }
    );
    return {
      result: result?.children.filter(
        (c) => typeof c !== 'string' && c.tag !== 'style'
      ),
      warnings: warn.mock.calls.map((args) => String(args[0]).split('\n')[0]),
    };
  } finally {
    warn.mockRestore();
  }
}

const cases: Record<string, [string, string]> = {
  'type, class, id and universal selectors': [
    `rect { fill: red } .a { stroke: blue } #b { opacity: 0.5 } * { stroke-width: 2 }`,
    `<rect class="a" id="b"/><circle/>`,
  ],
  'attribute selectors': [
    `[fill="red"] { stroke: green }
     [class~="x"] { opacity: 0.1 }
     [id^="pre"] { opacity: 0.2 }
     [id$="fix"] { opacity: 0.3 }
     [id*="mid"] { opacity: 0.4 }
     [stroke-width] { stroke-linecap: round }`,
    `<rect fill="red"/><rect class="y x"/><rect id="prefoo"/><rect id="barfix"/>
     <rect id="amidb"/><rect stroke-width="3"/>`,
  ],
  combinators: [
    `g rect { fill: red } g > circle { fill: blue } rect + circle { stroke: green }
     rect ~ ellipse { stroke: pink }`,
    `<g><g><rect/></g><circle/><rect/><circle/><line/><ellipse/></g><circle/>`,
  ],
  'structural pseudo-classes': [
    `rect:first-child { fill: red } rect:last-child { fill: blue }
     circle:nth-child(2n+1) { stroke: green } circle:not(.skip) { opacity: 0.5 }
     line:only-child { fill: pink } ellipse:nth-of-type(2) { fill: teal }
     g:empty { opacity: 0 }`,
    `<g><rect/><circle/><circle class="skip"/><circle/><rect/></g>
     <g><line/></g><g/><ellipse/><ellipse/>`,
  ],
  'non-matching pseudo-classes and pseudo-elements are dropped': [
    `rect:hover { fill: red } rect::before { fill: blue } rect:focus.a { fill: green }
     rect { stroke: black }`,
    `<rect class="a"/>`,
  ],
  'media queries and other at-rules': [
    `@media screen { .s { fill: red } }
     @media print { .p { fill: red } }
     @media (min-width: 100px) { .w { fill: red } }
     @media screen and (max-width: 10px) { .sw { fill: red } }
     @media all { .all { fill: red } }
     @supports (display: grid) { .sup { fill: red } }
     @font-face { font-family: Foo; src: url(foo.woff) }
     @keyframes spin { from { opacity: 0 } to { opacity: 1 } }
     @import url(other.css);
     .plain { fill: blue }`,
    `<rect class="s p w sw all sup plain"/>`,
  ],
  'specificity and source order': [
    `#id { fill: red } .c.d { fill: blue } .c { fill: green } rect { fill: black }
     .e { stroke: red } .f { stroke: blue }
     rect.c { opacity: 0.1 } g rect { opacity: 0.2 }`,
    `<g><rect id="id" class="c d"/><rect class="c d"/><rect class="c"/><rect/>
     <rect class="e f"/></g>`,
  ],
  'important and inline style priority': [
    `.a { fill: red } .b { fill: blue !important } .c { stroke: red !important }
     .d { opacity: 0.5 }`,
    `<rect class="a" style="fill: green"/><rect class="b" style="fill: green"/>
     <rect class="c" style="stroke: green !important"/>
     <rect class="d" style="opacity: 0.1; stroke-width: 3"/>`,
  ],
  'css variables': [
    `:root { --main: red; --other: var(--main); --spaced:   rgb(1, 2, 3)  ; }
     .a { fill: var(--main) } .b { stroke: var(--missing, blue) }
     .c { fill: var(--spaced) }`,
    `<rect class="a"/><rect class="b"/><rect class="c"/>
     <rect fill="var(--main)"/><rect stroke="var(--nope, green)"/>
     <rect fill="var(--other)"/>`,
  ],
  'value serialization': [
    `.a { fill: url(#grad); stroke: RGBA(0, 0, 0, .5); stroke-dasharray: 1  2   3;
          font-family: "Helvetica Neue", sans-serif; transform: translate(10px, 20px) }`,
    `<rect class="a"/>`,
  ],
  'case sensitive xml tag names': [
    `linearGradient { opacity: 0.1 } lineargradient { opacity: 0.9 }`,
    `<linearGradient/>`,
  ],
  'escaped and selector lists': [
    `.a\\:b { fill: red } rect, circle , ellipse { stroke: blue }`,
    `<rect class="a:b"/><circle/><ellipse/>`,
  ],
  'functional pseudo-classes': [
    `:is(rect, circle) { fill: red } :where(.w) { stroke: blue } g:has(> rect) { opacity: 0.5 }`,
    `<g><rect/></g><circle class="w"/>`,
  ],
  'invalid selectors and declarations are skipped': [
    `rect:unknown-pseudo { fill: red } rect { fill: blue; ; stroke }
     circle { fill: green }`,
    `<rect/><circle/>`,
  ],
  'broken stylesheet': [`rect { fill: red`, `<rect/>`],
  'comments and CDATA': [
    `<![CDATA[ /* c */ rect { fill: red } /* rect { fill: blue } */ ]]>`,
    `<rect/>`,
  ],
};

describe('inlineStyles', () => {
  test.each(Object.entries(cases))('%s', (_name, [css, body]) => {
    expect(inline(css, body)).toMatchSnapshot();
  });

  test('multiple style elements and foreignObject', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    let result: Serialized | undefined;
    parse(
      `<svg><style>rect { fill: red }</style><style>.a { stroke: blue }</style>
       <foreignObject><style>rect { fill: black }</style></foreignObject>
       <rect class="a"/></svg>`,
      (doc) => {
        inlineStyles(doc);
        result = serialize(doc);
        return doc;
      }
    );
    warn.mockRestore();
    expect(result).toMatchSnapshot();
  });
});
