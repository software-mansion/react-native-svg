import * as React from 'react';
import Svg, {Defs, Path, Use} from 'react-native-svg';

// Both squares should be visible, including the one inside the nested SVG.
export default function Test3201() {
  return (
    <Svg width={120} height={60}>
      <Defs>
        <Path id="square" d="M10 10H50V50H10Z" fill="teal" />
      </Defs>
      <Use href="#square" />
      <Svg width={120} height={60}>
        <Use href="#square" x={60} />
      </Svg>
    </Svg>
  );
}
