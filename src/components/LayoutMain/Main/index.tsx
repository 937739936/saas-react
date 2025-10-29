import React from 'react';
import type { ReactNode } from 'react';
import { Divider, Flex, Typography } from 'antd';
import styles from './index.module.less';

interface MainProps {
  /** 标题内容 */
  title?: ReactNode;
  /** 额外内容（通常放在右侧） */
  extra?: ReactNode;
  /** 子组件内容 */
  children?: ReactNode;
}

const Main: React.FC<MainProps> = ({ title, extra, children }) => {
  return (
    <div className={styles.main}>
      <Flex className={styles.content} justify="space-between" align="center">
        <Typography.Title level={4} style={{ fontWeight: 500 }}>
          {title}
        </Typography.Title>
        {extra}
      </Flex>
      <Divider style={{ margin: '12px 0' }} />
      {children}
    </div>
  );
};

export default Main;
