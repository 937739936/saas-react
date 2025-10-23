const utils = {
  addZero(num: number, length: number = 2) {
    return String(num).padStart(length, '0');
  },
};

export const ColorUtils = {
  hexToRgba: (hex: string, a: number = 1) => {
    hex = hex.replace('#', '');
    if (hex.length === 3) {
      hex = hex
        .split('')
        .map(function (char) {
          return char.repeat(2);
        })
        .join('');
    }
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    // let a = 1;
    if (hex.length === 8) {
      a = parseInt(hex.slice(6, 2), 16) / 255;
    }
    return `rgba(${r},${g},${b},${a})`;
  },
};

export class UrlParse {
  private domain = 'http://test.com';
  private url: URL | undefined;
  constructor(url: string) {
    if (!/^http/.test(url)) {
      url = 'http://test.com' + url;
    }
    this.url = new URL(url);
  }
  setParams(key: string, value: string) {
    if (this.url?.searchParams.has(key)) {
      this.url?.searchParams.set(key, value);
    } else {
      this.url?.searchParams.append(key, value);
    }
  }
  delParams(key: string) {
    this.url?.searchParams.delete(key);
  }
  toString() {
    return this.url?.toString().replace(this.domain, '') as keyof ApiMap;
  }
}

export default utils;
