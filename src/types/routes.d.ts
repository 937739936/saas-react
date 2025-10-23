import { ReactNode } from "react";
import {
  RouteObject,
  IndexRouteObject,
  NonIndexRouteObject,
} from "react-router-dom";
declare namespace RoutesTs {
  interface AppRouteBase extends Omit<RouteObject, "children"> {
    title?: string;
    index?: boolean;
    children?: AppRoutes;
    // 其他你可能需要的自定义属性
    icon?: ReactNode;
    hidden?: boolean;
    showTitle?: boolean;
  }
  type AppRoute = (IndexRouteObject | NonIndexRouteObject) & AppRouteBase;
  type AppRoutes = AppRoute[];
}
