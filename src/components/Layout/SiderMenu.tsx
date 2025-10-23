import React, { useEffect, useMemo, useState } from "react";
import type { MenuProps } from "antd";
import { Flex, Menu } from "antd";
import { useNavigate } from "react-router-dom";
import styles from "./index.module.less";
import LayoutController from "./index.controller";

interface LevelKeysProps {
  key?: string;
  children?: LevelKeysProps[];
}

const getLevelKeys = (items1: LevelKeysProps[]) => {
  const key: Record<string, number> = {};
  const func = (items2: LevelKeysProps[], level = 1) => {
    items2.forEach((item) => {
      if (item.key) {
        key[item.key] = level;
      }
      if (item.children) {
        func(item.children, level + 1);
      }
    });
  };
  func(items1);
  return key;
};

const SiderMenu: React.FC = () => {
  const { menuItems, selectedKeys } = LayoutController.useSnapshot();
  const [stateOpenKeys, setStateOpenKeys] = useState<string[]>([]);
  const navigate = useNavigate();
  const onTopClick: MenuProps["onClick"] = (e) => {
    navigate(e.key);
  };
  useEffect(() => {
    setStateOpenKeys([...selectedKeys]);
  }, [selectedKeys]);
  // 顶部菜单项
  const topItems: MenuProps["items"] = useMemo(() => {
    // 检查必要条件
    if (
      !menuItems ||
      !Array.isArray(menuItems) ||
      !selectedKeys ||
      !Array.isArray(selectedKeys) ||
      selectedKeys.length === 0
    ) {
      return [];
    }

    // 获取第一个选中的key
    const firstSelectedKey = selectedKeys[0];
    if (!firstSelectedKey) {
      return [];
    }

    // 查找匹配的菜单项并安全地获取其子项
    const matchingItem = menuItems.find(
      (item) =>
        item && typeof item.key === "string" && item.key === firstSelectedKey
    );

    // 确保返回的是有效的子项数组
    if (
      !matchingItem ||
      !matchingItem.children ||
      !Array.isArray(matchingItem.children)
    ) {
      return [];
    }

    return matchingItem.children;
  }, [menuItems, selectedKeys]);

  const levelKeys = useMemo(
    () => getLevelKeys(menuItems as LevelKeysProps[]),
    [menuItems]
  );
  const onOpenChange: MenuProps["onOpenChange"] = (openKeys) => {
    const currentOpenKey = openKeys.find((key) => !stateOpenKeys.includes(key));
    // open
    if (currentOpenKey !== undefined) {
      const repeatIndex = openKeys
        .filter((key) => key !== currentOpenKey)
        .findIndex((key) => levelKeys[key] === levelKeys[currentOpenKey]);

      setStateOpenKeys(
        openKeys
          // remove repeat key
          .filter((_, index) => index !== repeatIndex)
          // remove current level all child
          .filter((key) => levelKeys[key] <= levelKeys[currentOpenKey])
      );
    } else {
      // close
      setStateOpenKeys(openKeys);
    }
  };
  return (
    <>
      <Flex vertical justify="space-between" style={{ height: "100%" }}>
        {/* 顶部菜单 - 可选中项 */}
        <Menu
          mode="inline"
          openKeys={stateOpenKeys}
          className={styles.menu}
          onClick={onTopClick}
          onOpenChange={onOpenChange}
          selectedKeys={[...selectedKeys]}
          items={topItems}
          style={{ borderRight: 0 }}
        />
      </Flex>
    </>
  );
};

export default SiderMenu;
