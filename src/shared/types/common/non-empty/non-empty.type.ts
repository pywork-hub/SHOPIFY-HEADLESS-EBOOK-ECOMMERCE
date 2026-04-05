export type NonEmpty<T> =
  T extends Record<PropertyKey, never> ? never
  : T extends {} ? (keyof T extends never ? never : T)
  : T