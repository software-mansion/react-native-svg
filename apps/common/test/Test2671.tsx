import React, {useState} from 'react';
import {Button, Text, View} from 'react-native';
import {Line, Rect, Svg} from 'react-native-svg';

const small = 150;
const large = 300;

export default function App() {
  const [size, setSize] = useState(small);

  return (
    <View style={{padding: 50, gap: 16}}>
      <Button
        title={`Resize to ${size === small ? large : small}`}
        onPress={() => setSize(prev => (prev === small ? large : small))}
      />
      <Text>The red rect covers the blue box after each resize</Text>
      <View style={{width: size, height: size, backgroundColor: 'blue'}}>
        <Svg width="100%" height="100%">
          <Rect width="100%" height="100%" fill="red" />
        </Svg>
      </View>
      <Text>The red line spans the whole width after each resize</Text>
      <View style={{width: size}}>
        <Svg width="100%" height={4}>
          <Line x1="0" x2="100%" y1="2" y2="2" stroke="red" strokeWidth={4} />
        </Svg>
      </View>
    </View>
  );
}
