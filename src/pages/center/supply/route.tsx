import { Navigate } from 'react-router-dom';
import BuyPage from './contract/buy/index.page';
import SellPage from './contract/sell/index.page';
import type { RoutesTs } from '@/types/routes';

const systemRoutes: RoutesTs.AppRoute = {
  path: '/center/supply',
  title: '供应链管理',
  children: [
    {
      index: true,
      element: <Navigate to="/center/supply/contract" />,
    },
    {
      path: '/center/supply/contract',
      title: '合同管理',
      showTitle: true,
      children: [
        {
          index: true,
          element: <Navigate to="/center/supply/contract/buy" />,
        },
        {
          path: '/center/supply/contract/buy',
          title: '采购合同',
          showTitle: true,
          element: <BuyPage />,
        },
        {
          path: '/center/supply/contract/sell',
          title: '销售合同',
          showTitle: true,
          element: <SellPage />,
        },
      ],
    },
  ],
};

export default systemRoutes;
