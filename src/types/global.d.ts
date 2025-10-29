// eslint-disable-next-line @typescript-eslint/no-explicit-any
type dgAny = any;
interface Navigator {
  msSaveOrOpenBlob?: (blob: Blob, defaultName?: string) => boolean;
}
interface Number {
  toNumberString(min: number, max: number): string;
}
interface String {
  toNumberString(min: number, max: number): string;
}
