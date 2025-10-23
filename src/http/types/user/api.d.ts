declare namespace User {
  type Api = {
    /** 登录 */
    '/login/account': {
      request: {
        username: string;
        password: string;
      };
      response: Model.LoginResponse;
    };
    /** 登出 */
    '/login/logout': {
      request: object;
      response: object;
    };
    /** 获取用户信息 */
    '/user/detail': {
      request: object;
      response: Model.UserInfo;
    };
  };
}
