import { TabletOutlined } from "@ant-design/icons";
import { Button, Form, Input, Space } from "antd";
import React, { useCallback, useState } from "react";
import Http from "@/http";
import AppController from "@/store/app.store";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import regexp from "@/utils/regexp";

interface LoginFormValues {
  phone: string;
  captcha: string;
}

const CaptchaForm: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<LoginFormValues>();
  const [loading, setLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [captchaLoading, setCaptchaLoading] = useState(false);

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
      // const res = await Http.post("/login/phone", {
      //   phone: values.phone,
      //   captcha: values.captcha,
      // });

      // if (!res.success) {
      //   message.error(res.message || "登录失败");
      //   return;
      // }

      // await AppController.login(res.data);
      await AppController.login({
        token:
          "eyJhbGciOiJIUzI1NiJ9.eyJpYXQiOjE3NjExOTAxODYsInN1YiI6IjJjOTRhZjdiNGNkMjcyNDVhM2NkMjk3Nzc2MGQzNjI0IiwiZXhwIjoxNzYxMTkwMjQ2LCJuYmYiOjE3NjExOTAxODZ9.AaBwIaignbZnudcmWutfeM3aCMZ_wQXrFI7pelgB6ag",
        userInfo: {},
      });
      navigate("/");
    } catch (error) {
      message.error("登录失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      name="captcha"
      initialValues={{}} // 清空初始值，避免默认填充
      onFinish={onFinish}
      style={{ width: "300px" }}
    >
      <Form.Item
        name="phone"
        rules={[
          { required: true, message: "请输入手机号" },
          { pattern: regexp.isPhone, message: "请输入正确的手机号格式" },
        ]}
      >
        <Input
          prefix={<TabletOutlined style={{ color: "rgba(0,0,0,.25)" }} />}
          placeholder="请输入手机号"
          maxLength={11}
        />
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
        <Button type="primary" htmlType="submit" block loading={loading}>
          登录
        </Button>
      </Form.Item>
    </Form>
  );
};

export default CaptchaForm;
