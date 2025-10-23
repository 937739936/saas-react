import DictController from '@/store/dict.store';

// 字典工具函数
export const dictUtils = {
  // 获取字典选项
  getOptions(key: string) {
    return DictController.getDict(key);
  },

  // 获取标签
  getLabel(key: string, value: string | number) {
    return DictController.getDictLabel(key, value);
  },

  // 获取值
  getValue(key: string, label: string) {
    return DictController.getDictValue(key, label);
  },
};
