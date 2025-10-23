import React from "react";
import { Space } from "antd";
import styles from "./index.module.less";

const FooterMain: React.FC = () => {
  return (
    <Space className={styles.footer}>
      <span>数链科技SaaS服务平台 ©{new Date().getFullYear()} </span>
      <a
        href="https://beian.miit.gov.cn/"
        rel="noopener noreferrer"
        target="_blank"
      >
        备案号
      </a>
    </Space>
  );
};

export default FooterMain;
