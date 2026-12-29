import type { NumberProp } from '../../lib/extract/types';
import { HostComponent } from '../HostComponent';

export interface FilterPrimitiveCommonProps {
  x?: NumberProp;
  y?: NumberProp;
  width?: NumberProp;
  height?: NumberProp;
  result?: string;
}

export default class FilterPrimitive<P> extends HostComponent<
  P & FilterPrimitiveCommonProps
> {
  [x: string]: unknown;

  static defaultPrimitiveProps: React.ComponentProps<typeof FilterPrimitive> =
    {};
}
