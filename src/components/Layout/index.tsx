import { Outlet, useNavigate } from "react-router-dom";
import React, { useMemo } from "react";
import { ConfigProvider, Flex, Layout, theme } from "antd";
import SiderMenu from "./SiderMenu";
import CustomBreadcrumb from "./CustomBreadcrumb";
import HeaderMain from "./HeaderMain";
import FooterMain from "./FooterMain";
import { initNavigate } from "@/route/navigate";
import styles from "./index.module.less";
import ConfigController from "@/store/config.store.ts";

const { Content, Footer, Sider, Header } = Layout;
const DgLayout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  initNavigate(navigate);
  const {
    token: { padding },
  } = theme.useToken();

  const { themeConfig } = ConfigController.useSnapshot();
  // 根据主题设置不同的颜色配置
  const config = useMemo(
    () => ({
      token: {
        colorPrimary: themeConfig.colorPrimary,
        colorBgBase: themeConfig.bodyBlockBg,
        colorBgElevated: themeConfig.colorBgElevated,
        colorText: themeConfig.bodyBlockColor,
        colorTextDisabled: themeConfig.colorTextPlaceholder,
        colorTextDescription: themeConfig.colorTextPlaceholder,
        colorInfo: themeConfig.colorPrimary,
        colorIcon: themeConfig.colorTextPlaceholder,
        colorLink: themeConfig.colorPrimary,
        colorTextPlaceholder: themeConfig.colorTextPlaceholder,
        colorBorder: themeConfig.colorBorder,
        colorTextQuaternary: themeConfig.colorBorder,
      },
      components: {
        Layout: {
          headerBg: themeConfig.headerBg,
          headerColor: themeConfig.headerColor,
          headerPadding: "0 20px",
          headerHeight: 56,
          bodyBg: themeConfig.bodyBg,
          siderBg: themeConfig.siderBg,
          footerBg: themeConfig.footerBg,
          footerPadding: 5,
          triggerHeight: 36,
        },
        Menu: {
          itemBg: "rgba(0,0,0,0)",
          itemSelectedBg: "rgba(0,0,0,0)",
          itemHoverBg: "rgba(0,0,0,0)",
          itemActiveBg: "rgba(0,0,0,0)",
          subMenuItemBg: "rgba(0,0,0,0)",
          itemColor: themeConfig.siderColor,
          popupBg: themeConfig.siderBg,
          itemHoverColor: themeConfig.colorPrimary,
        },
        Breadcrumb: {
          itemColor: themeConfig.itemColor,
          lastItemColor: themeConfig.lastItemColor,
          linkColor: themeConfig.linkColor,
          linkHoverColor: themeConfig.linkHoverColor,
          separatorColor: themeConfig.separatorColor,
        },
        Tree: {
          colorBgContainer: "rgba(0,0,0,0)",
          directoryNodeSelectedBg: themeConfig.bodyBlockHoverBg,
          directoryNodeSelectedColor: themeConfig.colorPrimary,
        },
        Button: {
          primaryShadow: "none",
          dangerShadow: "none",
          defaultShadow: "none",
        },
        Select: {
          colorIconHover: "red",
        },
        Table: {
          borderColor: themeConfig.colorTableBorder,
          colorBgContainer: themeConfig.colorBgElevated,
        },
        Empty: {
          colorTextDescription: themeConfig.colorTextPlaceholder,
        },
        Descriptions: {
          labelColor: themeConfig.colorTextPlaceholder,
        },
        Timeline: {
          tailColor: themeConfig.colorBorder,
        },
        Tabs: {
          colorBgContainer: "rgba(0,0,0,0)",
        },
      },
    }),
    [themeConfig]
  );
  return (
    <ConfigProvider theme={config}>
      <Layout style={{ height: "100vh" }}>
        <Header>
          <Flex
            justify="space-between"
            align="center"
            style={{ height: "100%" }}
          >
            <HeaderMain />
          </Flex>
        </Header>

        <Layout className={styles.layout}>
          <Sider trigger={null} collapsible>
            <SiderMenu />
          </Sider>
          <Content>
            <CustomBreadcrumb />
            <Flex vertical justify="space-between" style={{ height: "100%" }}>
              <div
                id="layout_page_content"
                style={{
                  flex: 1,
                  padding,
                  overflowY: "auto",
                  overflowX: "hidden",
                }}
              >
                {children || <Outlet />}
              </div>
            </Flex>
          </Content>
        </Layout>
        <Footer style={{ textAlign: "center" }}>
          <FooterMain />
        </Footer>
      </Layout>
    </ConfigProvider>
  );
};

export default DgLayout;
