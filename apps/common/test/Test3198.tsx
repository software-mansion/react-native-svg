import React, {useState} from 'react';
import {Text, View} from 'react-native';
import Svg, {G, Rect} from 'react-native-svg';

export default function Test3198() {
  const [pressed, setPressed] = useState('nothing');

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Svg width={300} height={150} viewBox="0 0 300 150">
        <G
          accessible
          accessibilityLabel="Red square"
          onPress={() => setPressed('red')}>
          <Rect x={10} y={10} width={130} height={130} fill="red" />
        </G>
        <G
          accessible
          accessibilityLabel="Blue square"
          onPress={() => setPressed('blue')}>
          <Rect x={160} y={10} width={130} height={130} fill="blue" />
        </G>
      </Svg>
      <Text>Pressed: {pressed}</Text>
    </View>
  );
}
