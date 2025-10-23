import { Navigate } from "react-router-dom";
import CompanyPage from "./company/list/index.page";
import EmployeePage from "./company/employee/index.page";
import type { RoutesTs } from "@/types/routes";

const systemRoutes: RoutesTs.AppRoute = {
  path: "/center/system",
  title: "系统管理",
  children: [
    {
      index: true,
      element: <Navigate to="/center/system/company" />,
    },
    {
      path: "/center/system/company",
      title: "企业及员工管理",
      showTitle: true,
      children: [
        {
          index: true,
          element: <Navigate to="/center/system/company/index" />,
        },
        {
          path: "/center/system/company/index",
          title: "企业管理",
          showTitle: true,
          element: <CompanyPage />,
        },
        {
          path: "/center/system/company/employee",
          title: "员工账号管理",
          showTitle: true,
          element: <EmployeePage />,
        },
      ],
    },
  ],
};

export default systemRoutes;
