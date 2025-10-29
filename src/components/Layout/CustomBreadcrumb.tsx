// src/components/CustomBreadcrumb.tsx
import { Breadcrumb } from 'antd';
import { useLocation } from 'react-router-dom';
import { routes } from '@/route/config';
import type { RoutesTs } from '@/types/routes';
import { navigate } from '@/route/navigate';
import type { ReactNode } from 'react';
const findBreadcrumbItems = (
  currentPath: string,
  routeList: RoutesTs.AppRoutes,
): { title: ReactNode; onClick?: () => void }[] => {
  const items: { title: ReactNode; onClick?: () => void }[] = [];

  // 递归查找匹配的路由
  const findRoute = (
    routes: RoutesTs.AppRoutes,
    parents: RoutesTs.AppRoutes = [],
  ): boolean => {
    for (const route of routes) {
      // 处理动态路由参数（如 /user/:id）
      const path = route.path || '';
      const routePathPattern = path
        .replace(/\/:\w+/g, '/([^/]+)') // 将 :id 转换为正则捕获组
        .replace(/\*/g, '.*'); // 处理通配符

      const routeRegex = new RegExp(`^${routePathPattern}$`);

      // 精确匹配当前路径
      if (routeRegex.test(currentPath)) {
        // 添加所有父级路由
        parents.forEach(parent => {
          if (parent.title && parent.showTitle) {
            items.push({
              title: <span style={{ cursor: 'pointer' }}>{parent.title}</span>,
              onClick: () => {
                if (parent.path) {
                  navigate(parent.path);
                }
              },
            });
          }
        });

        // 添加当前路由
        if (route.title && route.showTitle) {
          items.push({ title: route.title });
        }
        return true;
      }

      // 检查子路由
      if (route.children) {
        if (findRoute(route.children, [...parents, route])) {
          return true;
        }
      }
    }
    return false;
  };
  findRoute(routeList);
  return items;
};

const CustomBreadcrumb = () => {
  const location = useLocation();
  const items = findBreadcrumbItems(location.pathname, routes);
  // 只有items长度大于1时才显示面包屑
  if (items.length <= 2) {
    return null;
  }

  return <Breadcrumb items={items} />;
};
export default CustomBreadcrumb;
