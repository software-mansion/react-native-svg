import React, {useState} from 'react';
import {Button, Text, View} from 'react-native';
import Svg, {
  Circle,
  Defs,
  Image,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';

const HEART =
  'M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13Z';

const icons = {
  stroke: <Path d={HEART} fill="none" stroke="crimson" strokeWidth={2} />,
  fill: <Path d={HEART} fill="seagreen" />,
  currentColor: (
    <Circle cx={12} cy={12} r={9} stroke="currentColor" strokeWidth={4} />
  ),
  gradient: (
    <>
      <Defs>
        <LinearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="gold" />
          <Stop offset="1" stopColor="purple" />
        </LinearGradient>
      </Defs>
      <Rect x={2} y={2} width={20} height={20} rx={5} fill="url(#gradient)" />
    </>
  ),
};

type IconName = keyof typeof icons;

const names = Object.keys(icons) as IconName[];

export default () => {
  const [cached, setCached] = useState(true);
  const [mountKey, setMountKey] = useState(0);
  const [index, setIndex] = useState(0);
  const [presses, setPresses] = useState(0);
  const [late, setLate] = useState(false);

  const onPress = () => setPresses(count => count + 1);

  const renderIcon = (name: IconName, size: number, color: string) => (
    <Svg
      key={`${size}${color}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      color={color}
      cacheKey={cached ? name : undefined}>
      {icons[name]}
    </Svg>
  );

  const renderLate = (nested: boolean, added?: 'press' | 'image') => {
    const content = (
      <>
        <Path
          testID={added === 'press' ? `late-press-${nested}` : undefined}
          d="M2 2H38V38H2Z"
          fill="skyblue"
          onPress={late && added === 'press' ? onPress : undefined}
        />
        {late && added === 'image' && (
          <Image width={40} height={40} href={require('./assets/earth.jpg')} />
        )}
      </>
    );
    return (
      <Svg
        key={`${nested}${added}`}
        width={40}
        height={40}
        cacheKey={cached ? `late-${nested}` : undefined}>
        {nested ? (
          <Svg width={40} height={40}>
            {content}
          </Svg>
        ) : (
          content
        )}
      </Svg>
    );
  };

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <View key={mountKey}>
        {[...names, ...names, ...names].map((name, row) => (
          <View key={row} style={{flexDirection: 'row'}}>
            {[24, 40].map(size =>
              ['blue', 'orange'].map(color => renderIcon(name, size, color)),
            )}
          </View>
        ))}
        <View style={{flexDirection: 'row'}}>
          {renderIcon(names[index], 80, 'blue')}
          {[false, true].map(nested => [
            renderLate(nested),
            renderLate(nested, 'press'),
            renderLate(nested, 'image'),
          ])}
        </View>
        <View style={{flexDirection: 'row'}}>
          {['left', 'right'].map(side => (
            <Svg
              key={side}
              width={80}
              height={40}
              cacheKey={cached ? 'pressable' : undefined}>
              <Path
                testID={`press-${side}`}
                d="M0 0H40V40H0Z"
                fill="tomato"
                onPress={onPress}
              />
            </Svg>
          ))}
        </View>
      </View>
      <Text>Pressed {presses} times</Text>
      <Button
        title={`cacheKey: ${cached ? 'on' : 'off'}`}
        onPress={() => setCached(!cached)}
      />
      <Button
        title={`Late press and image: ${late ? 'on' : 'off'}`}
        onPress={() => setLate(!late)}
      />
      <Button title="Remount" onPress={() => setMountKey(mountKey + 1)} />
      <Button
        title={`Change icon: ${names[index]}`}
        onPress={() => setIndex((index + 1) % names.length)}
      />
    </View>
  );
};
