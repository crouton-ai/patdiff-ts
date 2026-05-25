export const range = (start: number, stop: number): readonly number[] => {
  if (stop <= start) return [];
  const out = new Array<number>(stop - start);
  for (let i = 0; i < out.length; i++) out[i] = start + i;
  return out;
};

export const last = <T>(arr: readonly T[]): T | undefined =>
  arr.length === 0 ? undefined : arr[arr.length - 1];

export const groupBy = <T, K>(
  arr: readonly T[],
  key: (t: T) => K,
): ReadonlyMap<K, readonly T[]> => {
  const out = new Map<K, T[]>();
  for (const t of arr) {
    const k = key(t);
    const bucket = out.get(k);
    if (bucket === undefined) out.set(k, [t]);
    else bucket.push(t);
  }
  return out;
};

export const partition = <T>(
  arr: readonly T[],
  pred: (t: T) => boolean,
): readonly [readonly T[], readonly T[]] => {
  const yes: T[] = [];
  const no: T[] = [];
  for (const t of arr) (pred(t) ? yes : no).push(t);
  return [yes, no];
};

export const take = <T>(arr: readonly T[], n: number): readonly T[] =>
  arr.slice(0, Math.max(0, n));

export const drop = <T>(arr: readonly T[], n: number): readonly T[] =>
  arr.slice(Math.max(0, n));

export const splitAt = <T>(
  arr: readonly T[],
  n: number,
): readonly [readonly T[], readonly T[]] => {
  const i = Math.max(0, Math.min(n, arr.length));
  return [arr.slice(0, i), arr.slice(i)];
};

export const zip = <A, B>(
  a: readonly A[],
  b: readonly B[],
): readonly (readonly [A, B])[] => {
  const len = Math.min(a.length, b.length);
  const out = new Array<readonly [A, B]>(len);
  for (let i = 0; i < len; i++) out[i] = [a[i]!, b[i]!] as const;
  return out;
};

export const unzip = <A, B>(
  pairs: readonly (readonly [A, B])[],
): readonly [readonly A[], readonly B[]] => {
  const as = new Array<A>(pairs.length);
  const bs = new Array<B>(pairs.length);
  for (let i = 0; i < pairs.length; i++) {
    const [a, b] = pairs[i]!;
    as[i] = a;
    bs[i] = b;
  }
  return [as, bs];
};

export const arrayEquals = <T>(
  a: readonly T[],
  b: readonly T[],
  eq: (x: T, y: T) => boolean = Object.is,
): boolean => {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (!eq(a[i]!, b[i]!)) return false;
  }
  return true;
};
