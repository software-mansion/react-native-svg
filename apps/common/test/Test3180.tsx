import * as React from 'react';
import {Button, Switch, Text, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';

const PATHS = 100;
const ICON = 'M3 12h4l3 8 4-16 3 8h4';

export default function Test3180() {
  const [frame, setFrame] = React.useState(0);
  const [running, setRunning] = React.useState(true);
  const [nonScaling, setNonScaling] = React.useState(true);
  const [unparsable, setUnparsable] = React.useState(false);

  React.useEffect(() => {
    if (!running) {
      return;
    }
    const id = setInterval(() => setFrame(f => f + 1), 16);
    return () => clearInterval(id);
  }, [running]);

  const stroke = frame % 2 ? 'tomato' : 'teal';

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>
        Redraws: {frame} ({frame * PATHS} path draws)
      </Text>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text>non-scaling-stroke</Text>
        <Switch value={nonScaling} onValueChange={setNonScaling} />
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Text>unparsable d</Text>
        <Switch value={unparsable} onValueChange={setUnparsable} />
      </View>
      <Button
        title={running ? 'Pause' : 'Resume'}
        onPress={() => setRunning(r => !r)}
      />
      <Svg width="240" height="240" viewBox="0 0 24 24">
        {Array.from({length: PATHS}, (_, i) => (
          <Path
            key={i}
            d={ICON}
            transform={`rotate(${(i * 360) / PATHS} 12 12)`}
            stroke={stroke}
            strokeWidth={1}
            fill="none"
            vectorEffect={nonScaling ? 'non-scaling-stroke' : 'none'}
          />
        ))}
        {unparsable && (
          <Path d="L0 0" stroke={stroke} vectorEffect="non-scaling-stroke" />
        )}
      </Svg>
    </View>
  );
}
