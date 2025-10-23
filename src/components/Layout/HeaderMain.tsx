import React, { useEffect, useMemo, useRef, useState } from "react";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Col, Dropdown, Menu, Row, Space } from "antd";
import AppController from "@/store/app.store";
import PasswordModal from "./PasswordModal";
import type { PasswordModalType } from "./PasswordModal";
import styles from "./index.module.less";
import centerRoute from "@/route/config";
import { useLocation, useNavigate } from "react-router-dom";
import LayoutController from "./index.controller";

type MenuItem = Required<MenuProps>["items"][number];
const HeaderMain: React.FC = () => {
  const centerRoutesList = centerRoute.children || [];
  const location = useLocation();
  const navigate = useNavigate();
  const { menuItems, selectedKeys } = LayoutController.useSnapshot();
  const passwordModalRef = useRef<PasswordModalType>(null);
  const { user } = AppController.useSnapshot();
  useEffect(() => {
    LayoutController.setMenuItems(centerRoutesList);
  }, [centerRoutesList]);
  // 过滤出需要显示在菜单中的路由,children中做同样的处理\
  const items = useMemo((): MenuProps["items"] => {
    // 菜单项
    const _items: MenuProps["items"] = [
      {
        key: "password",
        label: "修改密码",
        icon: <UserOutlined />,
        onClick: () => passwordModalRef.current?.showModal(),
      },
      {
        type: "divider",
      },
      {
        key: "logout",
        label: "退出登录",
        danger: true,
        icon: <LogoutOutlined />,
        onClick: () => {
          AppController.logout();
        },
      },
    ];
    return _items;
  }, []);
  const MenuItems = useMemo((): MenuItem[] => {
    // 处理边界情况，确保menuItems是有效数组
    if (!menuItems || !Array.isArray(menuItems)) {
      return [];
    }

    return menuItems.map((route) => {
      // 创建基础菜单项
      const menuItem: MenuItem = {
        key: route.key,
        label: route.label,
      };

      // 处理二级路由（确保只保留两级）
      if (
        route.children &&
        Array.isArray(route.children) &&
        route.children.length > 0
      ) {
        const validChildren = route.children.map(
          (child: { key: string; label: string }) => {
            // 跳过无效的子菜单项
            if (!child || typeof child.key !== "string" || !child.label) {
              return undefined;
            }

            // 创建二级菜单项（不包含更深层级的子路由）
            return {
              key: child.key,
              label: child.label,
            };
          }
        );
        // 只有当存在有效子菜单时才添加children属性
        if (validChildren.length > 0) {
          return { ...menuItem, children: validChildren };
        }
      }

      return menuItem;
    });
  }, [menuItems]);

  // 根据当前路由设置选中项,收集所有层级的key
  useEffect(() => {
    const currentPath = location.pathname || "";
    // 递归查找匹配路径并收集所有层级的key
    const findMatchingPathKeys = (
      routes: any[],
      keysPath: string[] = []
    ): string[] | null => {
      for (const item of routes) {
        if (!item || !item.key) continue;

        // 添加当前层级的key到路径中
        const currentPathKeys = [...keysPath, item.key];

        // 如果当前路由项匹配，返回完整路径
        if (item.key === currentPath) {
          return currentPathKeys;
        }

        // 递归检查子路由
        if (item.children && Array.isArray(item.children)) {
          const matchedPath = findMatchingPathKeys(
            item.children,
            currentPathKeys
          );
          if (matchedPath) {
            return matchedPath;
          }
        }
      }
      return null;
    };

    // 确保centerRoutesList已定义且为数组
    if (!Array.isArray(menuItems)) {
      LayoutController.setSelectedKeys([]);
      return;
    }
    // 查找匹配路径的所有层级key
    const matchedPathKeys = findMatchingPathKeys(menuItems);
    if (matchedPathKeys && matchedPathKeys.length > 0) {
      // 设置所有层级的key，而不仅仅是最深层或父层
      LayoutController.setSelectedKeys(matchedPathKeys);
    } else {
      // 未找到匹配项时清空选中状态
      LayoutController.setSelectedKeys([]);
    }
  }, [location.pathname, menuItems]);

  const onClick: MenuProps["onClick"] = (e) => {
    navigate(e.key);
  };
  return (
    <>
      <Row
        wrap={false}
        gutter={16}
        align="middle"
        className={styles.headerMain}
      >
        <Col flex="none">
          <div className={styles.image}>
            <img src="/httpImage/static/img/logo.a3b21f72.png" alt="" />
          </div>
        </Col>
        <Col flex="auto">
          <Menu
            mode="horizontal"
            onClick={onClick}
            selectedKeys={[...selectedKeys]}
            items={MenuItems}
          />
        </Col>
        <Col flex="none">
          <Space>
            <Dropdown menu={{ items }}>
              <a onClick={(e) => e.preventDefault()}>
                <Space>
                  {user?.fullName}
                  <UserOutlined />
                </Space>
              </a>
            </Dropdown>
          </Space>
        </Col>
      </Row>
      <PasswordModal ref={passwordModalRef} />
    </>
  );
};

export default HeaderMain;
