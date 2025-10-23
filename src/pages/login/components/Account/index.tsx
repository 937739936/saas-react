import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Form, Input, Space } from "antd";
import React, { useState } from "react";
import Http from "@/http";
import AppController from "@/store/app.store";
import { useNavigate } from "react-router-dom";
import LoginController from "@/pages/login/index.controller";

interface LoginFormValues {
  username: string;
  password: string;
}

const AccountForm: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<LoginFormValues>();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    const res = await Http.post("/login/account", {
      username: values.username,
      password: values.password,
    });
    setLoading(false);
    if (!res.success) {
      return;
    }
    await AppController.login(res.data);
    navigate("/");
  };

  return (
    <Form
      form={form}
      name="account"
      onFinish={onFinish}
      style={{ width: "300px" }}
    >
      <Form.Item
        name="username"
        rules={[{ required: true, message: "请输入用户名" }]}
      >
        <Input
          prefix={<UserOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
          placeholder="用户名"
        />
      </Form.Item>
      <Form.Item
        name="password"
        rules={[{ required: true, message: "请输入密码" }]}
      >
        <Space>
          <Input.Password
            prefix={<LockOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
            placeholder="密码"
          />
          <Button
            type="default"
            onClick={() => LoginController.setViewMode("recover")}
            style={{ minWidth: "120px" }}
          >
            忘记密码
          </Button>
        </Space>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block loading={loading}>
          登录
        </Button>
      </Form.Item>
    </Form>
  );
};

export default AccountForm;
