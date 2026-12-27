import React from 'react';
import { tags } from '../../xmlTags';
import { FilterElement, Filters } from '../types';
import { parse } from './extractFiltersString';

export const extractFiltersCss = (rawFilters?: Filters | string): Filters => {
  if (!rawFilters) {
    return [];
  }
  if (Array.isArray(rawFilters)) {
    return rawFilters as Filters;
  }
  return parse(rawFilters);
};

type FilterChild = { name: keyof typeof tags } | React.ReactElement;

const mapChildren = (children: unknown) =>
  Array.isArray(children)
    ? children.map((child: FilterChild, index) =>
        React.isValidElement(child)
          ? child
          : mapFilterToComponent(child as FilterElement, index)
      )
    : children;

export const mapFilterToComponent = (
  { name, ...props }: FilterElement,
  index: number
): React.ReactElement | null => {
  if (!tags[name]) {
    return null;
  }
  const elementProps: Record<string, unknown> = {
    ...props,
    key: name + index,
  };
  if (elementProps.children) {
    elementProps.children = mapChildren(elementProps.children);
  }
  return React.createElement(
    tags[name] as React.ComponentType<object>,
    elementProps
  );
};
