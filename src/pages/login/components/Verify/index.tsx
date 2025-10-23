import { TabletOutlined } from "@ant-design/icons";
import { Button, Flex, Form, Input, Space } from "antd";
import React, { useCallback, useState } from "react";
import Http from "@/http";
import { message } from "antd";
import LoginController from "@/pages/login/index.controller";

interface LoginFormValues {
  account: string;
  phone: string;
  captcha: string;
}

const VerifyForm: React.FC = () => {
  const [form] = Form.useForm<LoginFormValues>();
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const [accountLoading, setAccountLoading] = useState(false);

  // 根据企业账号获取手机号
  const handleGetPhoneByAccount = useCallback(
    async (account: string) => {
      if (!account) return;

      setAccountLoading(true);
      try {
        // 这里需要调用根据企业账号获取手机号的API
        // 由于api.d.ts中没有定义该接口，这里模拟实现
        // 实际项目中需要后端提供对应的API接口
        // const res = await Http.get(`/login/getPhoneByAccount?account=${account}`);

        // 模拟API调用延迟
        await new Promise((resolve) => setTimeout(resolve, 500));

        // 模拟获取到的手机号
        const mockPhone = "13800138000";

        // 填充手机号到表单
        form.setFieldsValue({ phone: mockPhone });
      } catch (error) {
        message.error("获取手机号失败，请检查企业账号是否正确");
      } finally {
        setAccountLoading(false);
      }
    },
    [form]
  );
  // 处理企业账号失去焦点
  const handleAccountBlur = useCallback(async () => {
    const { account } = await form.validateFields(["account"]);
    if (account) {
      await handleGetPhoneByAccount(account);
    }
  }, [form, handleGetPhoneByAccount]);
  // 处理获取验证码
  const handleGetCaptcha = useCallback(async () => {
    const { phone } = await form.validateFields(["phone"]);
    setCaptchaLoading(true);
    try {
      // 调用获取验证码接口
      // const res = await Http.post("/login/sendCode", {
      //   phone,
      //   type: "login",
      // });

      // if (res.success) {
      message.success("验证码已发送");
      // 开始倒计时
      setCountdown(60);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      // } else {
      //   message.error(res.message || "获取验证码失败");
      // }
    } catch (error) {
      message.error("获取验证码失败，请稍后重试");
    } finally {
      setCaptchaLoading(false);
    }
  }, [form]);

  // 处理登录
  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      // 验证手机号和验证码
      // const res = await Http.post("/login/phone", {
      //   phone: values.phone,
      //   captcha: values.captcha,
      // });
      // if (!res.success) {
      //   message.error(res.message || "登录失败");
      //   return;
      // }
      LoginController.setStepsCurrent(1);
    } catch (error) {
      message.error("验证失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      name="login"
      onFinish={onFinish}
      style={{ width: "300px" }}
    >
      <Form.Item
        name="account"
        rules={[{ required: true, message: "请输入企业账号" }]}
      >
        <Input
          onBlur={handleAccountBlur}
          placeholder="请输入企业账号"
          suffix={accountLoading && <span>获取中...</span>}
        />
      </Form.Item>
      <Form.Item
        name="phone"
        rules={[{ required: true, message: "请输入企业账号获取手机号" }]}
      >
        <Input disabled placeholder="请输入企业账号获取手机号" maxLength={11} />
      </Form.Item>

      <Form.Item
        name="captcha"
        rules={[{ required: true, message: "请输入验证码" }]}
      >
        <Space>
          <Input placeholder="请输入验证码" style={{ flex: 1 }} maxLength={6} />
          <Button
            type="default"
            loading={captchaLoading}
            disabled={countdown > 0}
            onClick={handleGetCaptcha}
            style={{ minWidth: "120px" }}
          >
            {countdown > 0 ? `${countdown}秒后重新获取` : "获取验证码"}
          </Button>
        </Space>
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
            下一步
          </Button>
        </Flex>
      </Form.Item>
    </Form>
  );
};

export default VerifyForm;
