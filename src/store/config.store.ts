import { proxy, useSnapshot as useSnapshotValtio } from 'valtio';
import _ from 'lodash';
import { useProxy } from 'valtio/utils';
import handler from './handler';
import Http from '@/http';
import themeConfig from '@/assets/json/themeConfig.json';

type ConfigStoreType = {
  // config: Config.Controller.ConfigAdmin;
  themeConfig: Config.Controller.ThemeConfig;
};

const initStore: ConfigStoreType = {
  // config: {
  //   logoLarge: '',
  //   logoSmall: '',
  //   name: '',
  //   recordNumber: '',
  //   loginImg: '',
  // },
  themeConfig: {
    logoColor: '',
    colorPrimary: '',
    siderBg: '',
    siderColor: '',
    headerBg: '',
    headerColor: '',
    footerBg: '',
    footerColor: '',
    bodyBg: '',
    bodyBlockBg: '',
    colorBgElevated: '',
    bodyBlockHoverBg: '',
    bodyBlockColor: '',
    colorTextSub: '',
    itemColor: '',
    lastItemColor: '',
    linkColor: '',
    linkHoverColor: '',
    separatorColor: '',
    colorTextPlaceholder: '',
    colorTableBorder: '',
  },
};
const getColorValue = (color: string, channel: 'r' | 'g' | 'b') => {
  // 首先检查是否为渐变色
  if (color.includes('linear-gradient') || color.includes('radial-gradient')) {
    // 从渐变字符串中提取颜色值
    // 匹配渐变中的所有颜色，例如 #007bff 或 rgba(0,123,255,0.8)
    const colorMatch = color.match(/(#([0-9a-fA-F]{3}){1,2}|rgba?\([^)]+\))/);
    if (colorMatch && colorMatch[0]) {
      // 使用提取到的第一个颜色作为代表色
      return getColorValueFromSolidColor(colorMatch[0], channel);
    }
    return 0;
  }

  // 非渐变色使用原有逻辑
  return getColorValueFromSolidColor(color, channel);
};

// 提取纯色的RGB值的辅助函数
const getColorValueFromSolidColor = (
  color: string,
  channel: 'r' | 'g' | 'b',
) => {
  const div = document.createElement('div');
  div.style.color = color;
  document.body.appendChild(div);
  const computedColor = getComputedStyle(div).color;
  document.body.removeChild(div);

  const rgbMatch = computedColor.match(
    /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/,
  );
  if (!rgbMatch) return 0;
  const [, r, g, b] = rgbMatch.map(Number);
  return channel === 'r' ? r : channel === 'g' ? g : b;
};
// 获取颜色的亮度值
const getLuminance = (color: string): number => {
  const r = getColorValue(color, 'r') / 255;
  const g = getColorValue(color, 'g') / 255;
  const b = getColorValue(color, 'b') / 255;

  // 计算每个通道的亮度贡献
  const calculateChannel = (value: number): number => {
    return value <= 0.03928
      ? value / 12.92
      : Math.pow((value + 0.055) / 1.055, 2.4);
  };

  // 计算整体亮度
  return (
    0.2126 * calculateChannel(r) +
    0.7152 * calculateChannel(g) +
    0.0722 * calculateChannel(b)
  );
};
// 添加颜色对比度计算函数
function getContrastRatio(color1: string, color2: string): number {
  const luminance1 = getLuminance(color1);
  const luminance2 = getLuminance(color2);

  // 计算对比度比率（WCAG标准）
  const lighter = Math.max(luminance1, luminance2);
  const darker = Math.min(luminance1, luminance2);

  return (lighter + 0.05) / (darker + 0.05);
}
const store = handler<ConfigStoreType>(
  proxy<ConfigStoreType>(_.cloneDeep(initStore)),
  'configStore',
);
const ConfigController = {
  store,
  useSnapshot() {
    return useSnapshotValtio(store);
  },
  useProxy() {
    return useProxy(store);
  },
  clear() {
    _.assign(store, _.cloneDeep(initStore));
  },
  // 获取用户主题配置
  async getTheme() {
    this.setDefaultConfig(
      themeConfig[0].config as Config.Controller.ThemeConfig,
    );
  },
  setDefaultConfig(config: Config.Controller.Config = store.themeConfig) {
    const themeConfigCopy = _.cloneDeep(initStore.themeConfig);
    // 判断对象中每一个值是否是themeConfig的键
    Object.keys(config).forEach(key => {
      // 使用类型守卫+双重类型断言彻底解决问题
      if (Object.prototype.hasOwnProperty.call(themeConfigCopy, key)) {
        // 将key断言为themeConfig的键类型
        const configKey = key as keyof Config.Controller.Config;
        const value = config[configKey];
        if (value !== undefined) {
          themeConfigCopy[configKey] = value;
        }
      }
    });
    this.setTheme(themeConfigCopy);
  },
  setTheme(con: Config.Controller.Config = store.themeConfig) {
    const config: Config.Controller.ThemeConfig = _.cloneDeep(con);
    // 如果headerColor 不相同，根据新的headerColor重新计算itemColor,lastItemColor,linkColor,linkHoverColor, separatorColor,
    if (config.headerColor) {
      // 使用自定义函数代替_.getColor
      const r = getColorValue(config.headerColor, 'r');
      const g = getColorValue(config.headerColor, 'g');
      const b = getColorValue(config.headerColor, 'b');
      config.itemColor = `rgba(${r},${g},${b},0.45)`;
      config.lastItemColor = `rgba(${r},${g},${b},0.88)`;
      config.linkColor = `rgba(${r},${g},${b},0.45)`;
      config.linkHoverColor = `rgba(${r},${g},${b},0.88)`;
      config.separatorColor = `rgba(${r},${g},${b},0.45)`;
    }
    if (config.bodyBlockColor) {
      // 使用自定义函数代替_.getColor
      const r = getColorValue(config.bodyBlockColor, 'r');
      const g = getColorValue(config.bodyBlockColor, 'g');
      const b = getColorValue(config.bodyBlockColor, 'b');
      config.colorTextSub = `rgba(${r},${g},${b},0.8)`;
      config.colorTextPlaceholder = `rgba(${r},${g},${b},0.6)`;
      config.colorBorder = `rgba(${r},${g},${b},0.25)`;
      config.colorTableBorder = `rgba(${r},${g},${b},0.1)`;
    }
    if (config.bodyBlockBg) {
      // 使用自定义函数代替_.getColor
      const r = getColorValue(config.bodyBlockBg, 'r');
      const g = getColorValue(config.bodyBlockBg, 'g');
      const b = getColorValue(config.bodyBlockBg, 'b');
      // 自定义颜色时，计算一个合适的悬停颜色
      // 降低亮度约15%
      const newR = Math.max(0, Math.floor(r * 0.85));
      const newG = Math.max(0, Math.floor(g * 0.85));
      const newB = Math.max(0, Math.floor(b * 0.85));
      config.bodyBlockHoverBg = `rgb(${newR},${newG},${newB})`;
      config.colorBgElevated = `rgb(${r},${g},${b})`;
      // 判断colorBgElevated 和 bodyBlockColor 是否形成反差，bodyBlockColor能否正常展示
      if (config.bodyBlockColor) {
        const contrastRatio = getContrastRatio(
          config.colorBgElevated,
          config.bodyBlockColor,
        );
        // WCAG AA标准要求文本与背景的对比度至少为4.5:1
        if (contrastRatio < 4.5 && config.bodyBg) {
          // 如果对比度不足，则从bodyBg生成colorBgElevated
          const bgR = getColorValue(config.bodyBg, 'r');
          const bgG = getColorValue(config.bodyBg, 'g');
          const bgB = getColorValue(config.bodyBg, 'b');
          // 从bodyBg生成一个适合作为elevated背景的颜色
          // 这里的实现可以根据具体需求调整，比如降低透明度或调整亮度
          config.colorBgElevated = `rgb(${bgR},${bgG},${bgB})`;

          // 再次检查对比度，如果仍不足，使用黑白对比
          const newContrastRatio = getContrastRatio(
            config.colorBgElevated,
            config.bodyBlockColor,
          );
          if (newContrastRatio < 4.5) {
            // 获取bodyBlockColor的亮度
            const textLuminance = getLuminance(config.bodyBlockColor);
            // 如果文本较亮，使用深色背景；如果文本较暗，使用浅色背景
            config.colorBgElevated =
              textLuminance > 0.5 ? '#333333' : '#FFFFFF';
          }
        }
      }
    }
    store.themeConfig = config;
    this.updateRootStyle();
  },

  // 添加一个方法来更新 :root样式
  updateRootStyle() {
    // 创建或获取 style 标签
    let styleElement = document.getElementById('dynamic-root-style');
    if (!styleElement) {
      styleElement = document.createElement('style');
      styleElement.id = 'dynamic-root-style';
      document.head.appendChild(styleElement);
    }
    // 动态设置 CSS 样式
    styleElement.textContent = `
      :root {
        --colorPrimary: ${store.themeConfig.colorPrimary};
        --colorBorder: ${store.themeConfig.colorBorder};
        --bodyBg: ${store.themeConfig.bodyBg};
        --colorTableBorder: ${store.themeConfig.colorTableBorder};
        --bodyBlockBg: ${store.themeConfig.bodyBlockBg};
        --bodyBlockHoverBg: ${store.themeConfig.bodyBlockHoverBg};
        --bodyBlockColor: ${store.themeConfig.bodyBlockColor};
        --colorTextSub: ${store.themeConfig.colorTextSub};
        --colorTextPlaceholder: ${store.themeConfig.colorTextPlaceholder};
      }
    `;
  },
};
export default ConfigController;
