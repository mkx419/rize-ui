import type { Component, ComponentProps } from "svelte";
import type { VariantProps } from "tailwind-variants/lite";

export type StrictOmit<T, K extends PropertyKey> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};

export type Props<
  T extends Component<any, any, any>,
  V extends
    | ((...args: any) => any)
    | {
        readonly "~tv": "defineVariants";
      }
    | undefined = undefined,
> = [V] extends [undefined] ? ComponentProps<T> : ComponentProps<T> & VariantProps<NonNullable<V>>;
