import storage from '@/utils/storage';
import { subscribe } from 'valtio';
import _ from 'lodash';
// import { navigate } from '@/route/navigate';

export function handler<T extends Record<string | number | symbol, any>>(
  data: T,
  name: string,
  { pick, omit }: { pick?: (keyof T)[]; omit?: (keyof T)[] } = {},
) {
  const savedState = storage.local.get(name);

  if (savedState) {
    _.merge(data, savedState);
  }
  //创建订阅，用于持久化状态到storage
  subscribe(data, () => {
    if (pick) {
      const pickData = _.pick(data, pick);
      storage.local.set(name, pickData);
    } else if (omit) {
      const omitData = _.omit(data, omit);
      storage.local.set(name, omitData);
    } else {
      storage.local.set(name, data);
    }
    if (name === 'appStore' && !data?.token) {
      window.location.replace('/login');
    }
  });
  // storage.set(name, data);
  return data;
}

export default handler;
