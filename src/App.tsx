import { RouterProvider } from "react-router-dom";
import { App } from "antd";
import DictController from "@/store/dict.store";
import AppController from "@/store/app.store";
import ConfigController from "@/store/config.store";
import MainRouter from "./route";
import "./index.css";
import { useEffect } from "react";
function AppWrapper() {
  const { token } = AppController.useSnapshot();
  useEffect(() => {
    // 应用启动时加载配置
    ConfigController.getTheme();
  }, []);
  useEffect(() => {
    // 应用启动时有token的情况下加载字典
    if (token) {
      DictController.loadAllDicts();
    }
  }, [token]);
  return (
    <App>
      <RouterProvider router={MainRouter}></RouterProvider>
    </App>
  );
}

export default AppWrapper;
