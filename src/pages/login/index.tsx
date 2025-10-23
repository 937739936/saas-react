// src/pages/Login/index.tsx
import { Typography, Tabs, type TabsProps, Steps, Result, Button } from "antd";
import React, { useEffect } from "react";
import styles from "./index.module.less";
import FooterMain from "@/components/Layout/FooterMain";
import { useNavigate } from "react-router-dom";
import { initNavigate } from "@/route/navigate";
import AccountForm from "@/pages/login/components/Account";
import CaptchaForm from "@/pages/login/components/Captcha";
import LoginController from "@/pages/login/index.controller";
import VerifyForm from "@/pages/login/components/Verify";
import PasswordForm from "@/pages/login/components/Password";

const { Title } = Typography;

const LoginPage: React.FC = () => {
  const { viewMode, tabsCurrent, stepsCurrent } = LoginController.useSnapshot();
  const navigate = useNavigate();
  initNavigate(navigate);
  const items: TabsProps["items"] = [
    {
      key: "1",
      label: "手机验证码登录",
      children: <CaptchaForm />,
    },
    {
      key: "2",
      label: "账号密码登录",
      children: <AccountForm />,
    },
  ];
  useEffect(() => {
    return () => {
      LoginController.clear();
    };
  }, []);
  return (
    <div className={styles.loginContainer}>
      <div
        className={styles.loginBg}
        style={{
          background: `url(/httpImage/static/img/login.b3381f45.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>
      <div className={styles.loginCard}>
        {viewMode === "login" && (
          <>
            <Title level={3} className={styles.loginTitle}>
              SaaS服务平台
            </Title>
            <Tabs
              activeKey={tabsCurrent}
              onChange={LoginController.setTabsCurrent}
              className={styles.tabs}
              items={items}
            />
          </>
        )}
        {viewMode === "recover" && (
          <>
            <Title level={3} className={styles.loginTitle}>
              SaaS服务平台 - 密码找回
            </Title>
            <Steps
              progressDot
              current={stepsCurrent}
              items={[
                {
                  subTitle: "验证手机号",
                },
                {
                  subTitle: "设置新密码",
                },
                {
                  subTitle: "密码重置成功",
                },
              ]}
            />
            {stepsCurrent === 0 && <VerifyForm />}
            {stepsCurrent === 1 && <PasswordForm />}
            {stepsCurrent === 2 && (
              <Result
                status="success"
                extra={[
                  <Button
                    key="return"
                    style={{ width: "120px" }}
                    onClick={() => LoginController.setViewMode("login")}
                  >
                    返回
                  </Button>,
                  <Button
                    key="go"
                    style={{ width: "120px" }}
                    type="primary"
                    onClick={() => navigate("/")}
                  >
                    进入系统
                  </Button>,
                ]}
              />
            )}
          </>
        )}
      </div>
      <div className={styles.footer} style={{ color: "rgba(0,0,0,0.45)" }}>
        <FooterMain />
      </div>
    </div>
  );
};

export default LoginPage;
