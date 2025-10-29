import { Navigate } from 'react-router-dom';
import type { RoutesTs } from '@/types/routes';
import systemRoutes from './system/route';
import supplyRoutes from './supply/route';

const centerRoutes: RoutesTs.AppRoute = {
  path: '/center',
  title: '功能管理',
  children: [
    {
      index: true,
      element: <Navigate to="/center/system" />,
    },
    supplyRoutes,
    systemRoutes,
  ],
};

export default centerRoutes;
