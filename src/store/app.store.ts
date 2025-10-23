import { proxy, useSnapshot as useSnapshotValtio } from 'valtio';
import _ from 'lodash';
import { useProxy } from 'valtio/utils';
import handler from './handler';
import Http from '@/http';

type AppStoreType = {
  token?: string;
  user?: User.Model.UserInfo;
};

const initStore: AppStoreType = {
  token: '',
  user: {},
};
const store = handler<AppStoreType>(
  proxy<AppStoreType>(_.cloneDeep(initStore)),
  'appStore',
);
const AppController = {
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
  async login(loginRes?: User.Model.LoginResponse) {
    store.token = loginRes?.token;
    store.user = loginRes?.userInfo;
  },
  async logout() {
    const res = await Http.get('/login/logout');
    if (res.success) {
      AppController.clear();
    }
  },
  async refreshUser() {
    const res = await Http.get('/user/detail');
    if (res.success) {
      store.user = res.data;
    }
  },
};
export default AppController;
