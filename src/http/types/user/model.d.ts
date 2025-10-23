declare namespace User.Model {
  type UserInfo = {
    id?: number;
    /** 用户名 */
    username?: string;
    /** 用户昵称 */
    fullName?: string;
    /** 密码 */
    password?: string;
    /** 删除标志 0-正常 1-删除 */
    delFlag?: number;
    /** 创建人 */
    createdBy?: string;
    /** 创建时间 */
    createdTime?: string;
    /** 最后修改人 */
    lastModifiedBy?: string;
    /** 最后修改时间 */
    lastModifiedTime?: string;
  };
  type LoginResponse = {
    token: string;
    userInfo: UserInfo;
  };
  type UserPageParams = {
    fullName: string;
  };
  type UserPage = {
    /**
     * 创建时间
     */
    createdTime?: string;
    /**
     * 邮箱
     */
    email?: string;
    /**
     * 启用状态
     */
    enabled?: boolean;
    /**
     * 姓名
     */
    fullName?: string;
    /**
     * 用户id
     */
    id?: number;
    /**
     * 手机号
     */
    phone?: string;
    /**
     * 备注
     */
    remark?: string;
    /**
     * 用户名
     */
    username?: string;
    enabled: boolean;
  };
  type ConfigUserInfo = UserPage & {
    password: string;
  };
}
