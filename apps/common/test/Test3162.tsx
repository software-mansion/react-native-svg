import * as React from 'react';
import {Text, View} from 'react-native';
import Svg, {Defs, Pattern, Rect} from 'react-native-svg';

const tile = <Rect width="10" height="10" fill="black" />;

export default function Test3162() {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>The first two patterns should paint nothing.</Text>
      <View style={{flexDirection: 'row'}}>
        <Svg width="100" height="100">
          <Defs>
            <Pattern id="missing-size">{tile}</Pattern>
          </Defs>
          <Rect width="100" height="100" fill="url(#missing-size)" />
        </Svg>
        <Svg width="100" height="100">
          <Defs>
            <Pattern id="missing-height" width="20%">
              {tile}
            </Pattern>
          </Defs>
          <Rect width="100" height="100" fill="url(#missing-height)" />
        </Svg>
        <Svg width="100" height="100">
          <Defs>
            <Pattern id="explicit-size" width="20%" height="20%">
              {tile}
            </Pattern>
          </Defs>
          <Rect width="100" height="100" fill="url(#explicit-size)" />
        </Svg>
      </View>
    </View>
  );
}
