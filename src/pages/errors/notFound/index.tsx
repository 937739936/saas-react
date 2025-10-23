import { Button, Result } from "antd";
import style from "./index.module.less";

export const NotFoundPage = () => {
  return (
    <div className={style.notFound}>
      <Result
        status="404"
        title="404"
        subTitle="Sorry, the page you visited does not exist."
        extra={<Button type="primary">Back Home</Button>}
      />
    </div>
  );
};
