import { LockOutlined } from "@ant-design/icons";
import { Button, Flex, Form, Input, message } from "antd";
import React, { useCallback, useState } from "react";
import Http from "@/http";
import LoginController from "@/pages/login/index.controller";
import regexp from "@/utils/regexp";

interface PasswordFormValues {
  newPassword: string;
  confirmPassword: string;
}

const PasswordForm: React.FC = () => {
  const [form] = Form.useForm<PasswordFormValues>();
  const [loading, setLoading] = useState(false);
  // 验证两次密码是否一致
  const validateConfirmPassword = useCallback(
    (_: any, value: string) => {
      if (!value) {
        return Promise.reject(new Error("请再次输入新密码"));
      }
      if (value !== form.getFieldValue("newPassword")) {
        return Promise.reject(new Error("两次输入的密码不一致"));
      }
      return Promise.resolve();
    },
    [form]
  );

  // 处理密码重置提交
  const onFinish = async (values: PasswordFormValues) => {
    setLoading(true);
    try {
      // 调用密码重置接口
      // 实际项目中需要后端提供对应的API接口
      // const res = await Http.post('/login/resetPassword', {
      //   newPassword: values.newPassword
      // });

      // 模拟API调用延迟
      await new Promise((resolve) => setTimeout(resolve, 800));
      message.success("密码重置成功");
      // 重置成功后返回登录界面
      LoginController.setStepsCurrent(2);
    } catch (error) {
      message.error("密码重置失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      name="passwordReset"
      onFinish={onFinish}
      style={{ width: "300px" }}
    >
      <Form.Item
        name="newPassword"
        validateFirst
        rules={[
          { required: true, message: "请输入新密码" },
          { min: 6, message: "密码长度不能少于6位" },
          { max: 20, message: "密码长度不能超过20位" },
          {
            pattern: regexp.isPassword,
            message: "密码必须包含大小写字母和数字(6-20位)",
          },
        ]}
      >
        <Input.Password placeholder="请输入新密码" />
      </Form.Item>

      <Form.Item
        name="confirmPassword"
        validateFirst
        rules={[
          { required: true, message: "请再次输入新密码" },
          { validator: validateConfirmPassword },
        ]}
      >
        <Input.Password placeholder="请再次输入新密码" />
      </Form.Item>

      <Form.Item>
        <Flex justify="space-between" align="center" gap="middle">
          <Button
            type="default"
            onClick={() => LoginController.setViewMode("login")}
            style={{ width: "50%" }}
          >
            取消
          </Button>
          <Button
            style={{ width: "50%" }}
            type="primary"
            htmlType="submit"
            block
            loading={loading}
          >
            确认重置
          </Button>
        </Flex>
      </Form.Item>
    </Form>
  );
};

export default PasswordForm;
