import type { ComponentRef } from 'react';
import { Component } from 'react';
import type { HostComponent as RNHostComponent } from 'react-native';

type HostInstance<P> = {
  setNativeProps(nativeProps: P): void;
};

type NativeInstance<P, C extends Component = never> =
  | (ComponentRef<RNHostComponent<object>> & HostInstance<P>)
  | (C & HostInstance<P>);

export class HostComponent<
  P,
  C extends Component = never,
> extends Component<P> {
  root: NativeInstance<P, C> | null = null;

  refMethod = (instance: NativeInstance<P, C> | null) => {
    this.root = instance;
  };

  // Hack to make Animated work with these components.
  getNativeScrollRef(): NativeInstance<P, C> | null {
    return this.root;
  }

  setNativeProps: HostInstance<P>['setNativeProps'] = (nativeProps) => {
    this.root?.setNativeProps(nativeProps);
  };
}
