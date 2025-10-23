import Http from "@/http";
import { Modal, Form, Input, App } from "antd";
import { forwardRef, useState, useImperativeHandle, useCallback } from "react";

export interface PasswordModalType {
  showModal: () => void;
}
const { useApp } = App;
const PasswordModal = forwardRef<PasswordModalType>((_, ref) => {
  const { message } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  useImperativeHandle(ref, () => {
    return {
      showModal: () => {
        setIsModalOpen(true);
      },
    };
  });
  const handleOk = async () => {
    // const values = await form.validateFields();
    // setLoading(true);
    // const res = await Http.post('/user/updatePassword', {
    //   oldPassword: values.oldPassword,
    //   newPassword: values.newPassword,
    // });
    // setLoading(false);
    // if (!res.success) {
    //   return;
    // }
    message.success("密码修改成功");
    setIsModalOpen(false);
    form.resetFields();
  };

  const handleCancel = useCallback(() => {
    setIsModalOpen(false);
    form.resetFields();
  }, [form]);

  return (
    <>
      <Modal
        title="修改密码"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="确认"
        cancelText="取消"
        confirmLoading={loading}
        destroyOnHidden
      >
        <Form form={form} layout="vertical">
          {/* 旧密码字段 */}
          <Form.Item
            name="oldPassword"
            label="旧密码"
            rules={[
              { required: true, message: "请输入旧密码" },
              { min: 6, message: "密码长度不能少于6位" },
              { max: 20, message: "密码长度不能多于20位" },
            ]}
          >
            <Input.Password placeholder="请输入当前使用的密码" />
          </Form.Item>

          {/* 新密码字段 */}
          <Form.Item
            name="newPassword"
            label="新密码"
            rules={[
              { required: true, message: "请输入新密码" },
              { min: 6, message: "密码长度不能少于6位" },
              { max: 20, message: "密码长度不能多于20位" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("oldPassword") !== value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("新密码不能与旧密码相同"));
                },
              }),
            ]}
          >
            <Input.Password placeholder="请输入新密码" />
          </Form.Item>

          {/* 确认密码字段 */}
          <Form.Item
            name="confirmPassword"
            label="确认新密码"
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "请再次输入新密码" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("两次输入的密码不一致"));
                },
              }),
            ]}
          >
            <Input.Password placeholder="请再次输入新密码" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
});

export default PasswordModal;
