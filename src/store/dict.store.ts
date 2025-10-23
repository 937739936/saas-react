import { proxy, useSnapshot as useSnapshotValtio } from 'valtio';
import _ from 'lodash';
import { useProxy } from 'valtio/utils';
import handler from './handler';
import Http from '@/http';

// 字典存储类型
interface DictStoreType {
  dicts: Record<
    string,
    Array<{
      label: string;
      value: string | number;
    }>
  >;
}

const initStore: DictStoreType = {
  dicts: {},
};

const store = handler<DictStoreType>(
  proxy<DictStoreType>(_.cloneDeep(initStore)),
  'dictStore',
);

const DictController = {
  store,

  useSnapshot() {
    return useSnapshotValtio(store);
  },

  useProxy() {
    return useProxy(store);
  },

  // 获取所有字典数据
  async loadAllDicts() {
    // try {
    //   // 这里调用你的字典接口
    //   const res = await Http.get('/dict/all');
    //   if (res.success) {
    //     // 将对象格式转换为数组格式
    //     store.dicts = Object.entries(res.data || {}).reduce(
    //       (acc, [key, dictValue]) => {
    //         acc[key] = Object.entries(dictValue as Record<string, unknown>).map(
    //           ([value, label]) => ({
    //             label: label as string,
    //             value,
    //           }),
    //         );
    //         return acc;
    //       },
    //       {} as Record<string, Array<{ label: string; value: string }>>,
    //     );
    //   }
    // } catch (error) {
    //   console.error('加载字典失败:', error);
    // }
  },

  // 获取指定字典
  getDict(key: string) {
    return store.dicts[key] || [];
  },

  // 获取字典标签
  getDictLabel(key: string, value: string | number) {
    const dict = store.dicts[key] || [];
    const item = dict.find(item => item.value === value);
    return item?.label || String(value);
  },

  // 获取字典值
  getDictValue(key: string, label: string) {
    const dict = store.dicts[key] || [];
    const item = dict.find(item => item.label === label);
    return item?.value || label;
  },

  // 重新加载字典
  async reloadDicts() {
    store.dicts = {};
    await this.loadAllDicts();
  },

  // 清空字典
  clear() {
    _.assign(store, _.cloneDeep(initStore));
  },
};

export default DictController;
