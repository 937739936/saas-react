import { proxy, useSnapshot as useSnapshotValtio } from 'valtio';
import { assign, cloneDeep } from 'lodash';
import { useProxy } from 'valtio/utils';
import handler from '@/store/handler';
import type { MenuProps } from 'antd';
import type { RoutesTs } from '@/types/routes';

type MenuItem = Required<MenuProps>['items'][number];
type LayoutStoreType = {
  /** 所有的菜单项list */
  menuItems: MenuItem[];
  /** 选中的菜单key */
  selectedKeys: string[];
  /** 修改密码弹框是否显示 */
  isChangePasswordModalVisible: boolean;
};
// 过滤出需要显示在菜单中的路由,children中做同样的处理
const filterRoutes = (routes: RoutesTs.AppRoute[]): MenuItem[] => {
  if (!routes || routes.length === 0) {
    return [];
  }

  return routes
    .filter((route): route is RoutesTs.AppRoute =>
      Boolean(route.path && route.title),
    )
    .map(route => {
      // 递归处理子路由
      const children =
        route.children && route.children.length > 0
          ? filterRoutes(route.children)
          : undefined;

      // 根据是否有子路由返回不同的菜单类型
      const menuItem: MenuItem = {
        key: route.path,
        label: route.title,
        ...(children && children.length > 0 ? { children } : {}),
      } as MenuItem;

      return menuItem;
    })
    .filter((item): item is MenuItem => item !== undefined);
};
const initStore: LayoutStoreType = {
  menuItems: [],
  selectedKeys: [],
  isChangePasswordModalVisible: false,
};
const store = handler<LayoutStoreType>(
  proxy<LayoutStoreType>(cloneDeep(initStore)),
  'layoutStore',
);

const LayoutController = {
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
  setMenuItems(centerRoutesList: RoutesTs.AppRoute[]) {
    store.menuItems = filterRoutes(centerRoutesList);
  },
  setSelectedKeys(selectedKeys: string[]) {
    store.selectedKeys = selectedKeys;
  },
  // 设置修改密码弹框是否显示
  setIsChangePasswordModalVisible(isChangePasswordModalVisible: boolean) {
    store.isChangePasswordModalVisible = isChangePasswordModalVisible;
  },
};
export default LayoutController;
