import * as React from 'react';
import {ScrollView, Text, View} from 'react-native';
import Svg, {Text as SvgText} from 'react-native-svg';

const RLM = String.fromCharCode(0x200f);
const LRM = String.fromCharCode(0x200e);
const ALM = String.fromCharCode(0x061c);
const RLI = String.fromCharCode(0x2067);
const PDI = String.fromCharCode(0x2069);
const ZWJ = String.fromCharCode(0x200d);
const SMILE = String.fromCodePoint(0x1f60a);
const COOL = String.fromCodePoint(0x1f60e);
const FAMILY = [0x1f468, 0x1f469, 0x1f467]
  .map(cp => String.fromCodePoint(cp))
  .join(ZWJ);

// Every SVG text is red Courier. A black copy in the system font means the
// emoji branch of RNSVGTSpan drew characters that are not emoji.
const cases: [string, string][] = [
  ['RLM + Arabic', `${RLM}12 تفاعل`],
  ['ALM + Arabic', `${ALM}12 تفاعل`],
  ['LRM + Arabic', `${LRM}عربي`],
  ['RLI … PDI', `${RLI}12 تفاعل${PDI}`],
  ['Emoji in Arabic', `مرحبا ${SMILE} عالم`],
  ['Two emoji in Arabic', `عربي ${SMILE}${COOL} عربي`],
  ['Emoji in Latin', `Hi ${SMILE}${COOL} there`],
  ['ZWJ emoji', `Family ${FAMILY}`],
];

export default function Test3173() {
  return (
    <ScrollView contentContainerStyle={{padding: 12, paddingTop: 60}}>
      {cases.map(([label, text]) => (
        <View key={label} style={{marginBottom: 8}}>
          <Text style={{fontSize: 12, color: 'gray'}}>{label}</Text>
          <Text style={{fontSize: 18, fontFamily: 'Courier', color: 'red'}}>
            {text}
          </Text>
          <Svg width={320} height={28}>
            <SvgText x={4} y={20} fontSize={18} fontFamily="Courier" fill="red">
              {text}
            </SvgText>
          </Svg>
        </View>
      ))}
    </ScrollView>
  );
}
