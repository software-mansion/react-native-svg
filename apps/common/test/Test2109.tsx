import * as React from 'react';
import {ScrollView, Text, View} from 'react-native';
import Svg, {Line, Text as SvgText} from 'react-native-svg';

const ZWNJ = String.fromCharCode(0x200c);
const WAVE = String.fromCodePoint(0x1f44b);

// Each SVG text (blue) should look like the React Native text above it.
const cases: [string, string][] = [
  ['Arabic', 'السلام عليكم'],
  ['Arabic with marks', 'شُكْرًا لَكُمْ'],
  ['Persian with ZWNJ', `می${ZWNJ}خواهم فارسی بنویسم`],
  ['Urdu', 'اردو زبان'],
  ['Hebrew with points', 'שָׁלוֹם עוֹלָם'],
  ['Arabic, digits and Latin', 'السعر 25 USD (شامل)'],
  ['Latin, then Arabic', 'Total: 25 ريال'],
  ['Arabic in Latin', 'Thanks (شكراً)!'],
  ['Emoji in Arabic', `مرحبا ${WAVE} بالعالم`],
  ['Latin', 'AVATAR Toffee fi 0123'],
];

const anchors: ['start' | 'middle' | 'end', number][] = [
  ['start', 4],
  ['middle', 165],
  ['end', 326],
];

export default function Test2109() {
  return (
    <ScrollView contentContainerStyle={{padding: 12, paddingTop: 60}}>
      {cases.map(([label, text]) => (
        <View key={label} style={{marginBottom: 6}}>
          <Text style={{fontSize: 12, color: 'gray'}}>{label}</Text>
          <Text style={{fontSize: 18}}>{text}</Text>
          <Svg width={330} height={28}>
            <SvgText x={4} y={20} fontSize={18} fill="blue">
              {text}
            </SvgText>
          </Svg>
        </View>
      ))}
      <Text style={{fontSize: 12, color: 'gray'}}>textAnchor</Text>
      {anchors.map(([anchor, x]) => (
        <Svg key={anchor} width={330} height={28}>
          <Line x1={x} y1={0} x2={x} y2={28} stroke="red" />
          <SvgText x={x} y={20} fontSize={18} fill="blue" textAnchor={anchor}>
            مرحبا بالعالم
          </SvgText>
        </Svg>
      ))}
    </ScrollView>
  );
}
