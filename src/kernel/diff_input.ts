export type DiffInput = {
  readonly name: string;
  readonly text: string;
};

export const create = (name: string, text: string): DiffInput => ({
  name,
  text,
});

export const name = (t: DiffInput): string => t.name;
export const text = (t: DiffInput): string => t.text;
