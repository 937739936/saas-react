import { Navigate, redirect } from 'react-router-dom';
import AppController from '@/store/app.store';
import LoginPage from '@/pages/login';
import type { RoutesTs } from '@/types/routes';
import DgLayout from '@/components/Layout';
import { NotFoundPage } from '@/pages/errors/notFound';
import centerRoutes from '@/pages/center/route';

export default centerRoutes;
export const routes: RoutesTs.AppRoutes = [
  {
    title: '登录',
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <DgLayout />,
    errorElement: (
      <DgLayout>
        <NotFoundPage />
      </DgLayout>
    ),
    loader: () => {
      if (!AppController.store.token) {
        return redirect('/login');
      }
      return AppController.store.token;
    },
    children: [
      {
        index: true,
        element: <Navigate to="/center" />,
      },
      centerRoutes,
      {
        path: '404',
        element: <NotFoundPage />,
      },
    ],
  },
];
