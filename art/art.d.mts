export interface Pose {
  /** Left and right arm angle: 0 down, 90 out, 170 up. */
  l?: number;
  r?: number;
  /** 1 for running or jumping legs. */
  k?: 0 | 1;
  m?: 'happy' | 'sad' | 'scared' | 'sing' | 'shut' | '';
  /** The elephant's trunk: curled up, dipped into something on its left, or stretched up to the right. */
  up?: 0 | 1 | 'pot' | 'high';
}
type Draw = (pose?: Pose) => string;
export const characters: Record<'uma' | 'papa' | 'donkey' | 'goat' | 'cow' | 'tiger' | 'deer' | 'elephant' | 'mouse' | 'monkey' | 'cat' | 'amrita' | 'bull' | 'nani' | 'ma' | 'farmer', Draw> &
  Record<'crow' | 'parrot' | 'mynah', (flying?: 0 | 1) => string> & {
    /** The second cat in a story wears another colour. */
    cat: (pose?: Pose, colour?: string) => string;
    peacock: () => string;
    /** A mood ('', 'shy' or 'sing'), and 1 when its head is inside the shell. */
    turtle: (mood?: string, hidden?: 0 | 1) => string;
    fish: (colour?: string) => string;
    butterfly: (colour?: string) => string;
  };
type Coloured = (colour?: string) => string;
export const things: Record<'umbrella' | 'house' | 'harmonium' | 'rose' | 'key' | 'sweet' | 'book' | 'crown' | 'bananas' | 'apple' | 'jalebi' | 'coin' | 'drum' | 'boat' | 'plant' | 'milk' | 'grass' | 'letter' | 'cake', string> &
  Record<'bush' | 'shoe' | 'bag' | 'flower', Coloured> & {
    mango: (size?: number) => string;
    cloud: (colour: string) => string;
    tree: (light?: string, dark?: string, lean?: number) => string;
    kite: (size?: number) => string;
    roti: (turn?: number, mood?: Pose['m']) => string;
  };
export const backgrounds: Record<string, string>;
export function at(x: number, y: number, size: number, drawing: string, flip?: boolean): string;
export function ln(path: string, colour: string, width: number, extra?: string): string;
export function pa(path: string, fill: string, extra?: string): string;
export function el(x: number, y: number, rx: number, ry: number, fill: string, extra?: string): string;
export function star(x: number, y: number, size?: number, colour?: string): string;
export function leaf(x: number, y: number, turn: number, colour?: string): string;
export function note(x: number, y: number, colour: string): string;
