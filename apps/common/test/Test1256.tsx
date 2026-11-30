import * as React from 'react';
import {Text, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';

export default function Test1256() {
  const [presses, setPresses] = React.useState(0);
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>Pressed {presses} times</Text>
      <Svg width="200" height="120">
        <Path
          d="M 100 10 L 100 110"
          stroke="black"
          strokeWidth="20"
          onPress={() => setPresses(count => count + 1)}
        />
      </Svg>
    </View>
  );
}
