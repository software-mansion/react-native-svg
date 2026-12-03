import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import Svg, {Circle, Defs, Ellipse, Marker, Text} from 'react-native-svg';

// On iOS the count stayed at 0: drawing the ellipse's marker stopped the Svg
// from redrawing.
export default function Test2937() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(count => count + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Svg height="300" width="400">
        <Defs>
          <Marker
            id="selection"
            markerUnits="userSpaceOnUse"
            refX="0"
            refY="0"
            orient="auto">
            <Circle fill="#3a6cff" r={5} cx={0} cy={0} />
          </Marker>
        </Defs>
        <Text x={5} y={20} fill="black">
          {seconds}
        </Text>
        <Ellipse
          cx="200"
          cy="170"
          rx="30%"
          ry="10%"
          stroke="purple"
          strokeWidth="2"
          fill="yellow"
          marker="url(#selection)"
        />
      </Svg>
    </View>
  );
}
