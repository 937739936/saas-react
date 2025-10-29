import { proxy, useSnapshot as useSnapshotValtio } from 'valtio';
import { assign, cloneDeep } from 'lodash';
import { useProxy } from 'valtio/utils';
import handler from '@/store/handler';

type LoginStoreType = {
  /** 视图 */
  viewMode: 'login' | 'recover';
  /** 登录选项卡 */
  tabsCurrent: string;
  /** 找回密码步骤 */
  stepsCurrent: number;
};

const initStore: LoginStoreType = {
  viewMode: 'login',
  tabsCurrent: '1',
  stepsCurrent: 0,
};

const store = handler<LoginStoreType>(
  proxy<LoginStoreType>(cloneDeep(initStore)),
  'loginStore',
);

const LoginController = {
  store,
  useSnapshot() {
    return useSnapshotValtio(store);
  },
  useProxy() {
    return useProxy(store);
  },
  clear() {
    assign(store, cloneDeep(initStore));
  },
  /** 设置登录选项卡 */
  setTabsCurrent(tabsCurrent: LoginStoreType['tabsCurrent']) {
    store.tabsCurrent = tabsCurrent;
  },
  // 设置视图模式
  setViewMode(viewMode: LoginStoreType['viewMode']) {
    store.viewMode = viewMode;
    store.stepsCurrent = 0;
  },
  // 设置找回密码步骤
  setStepsCurrent(stepsCurrent: LoginStoreType['stepsCurrent']) {
    store.stepsCurrent = stepsCurrent;
  },
};
export default LoginController;
