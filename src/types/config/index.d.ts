declare namespace Config.Controller {
    type ConfigAdmin = {
        /**
         * 大logo图片地址
         */
        logoLarge: string;
        /**
         * 小logo图片地址
         */
        logoSmall: string;
        /**
         * 平台名称
         */
        name: string;
        /**
         * 备案号
         */
        recordNumber: string;
        /**
         * 登录背景图片地址
         */
        loginImg: string;
    };
    type Config = {
        /**
         * logo颜色
         */
        logoColor: string;
        /**
         * 主体背景色
         */
        bodyBg: string;
        /**
         * 主体区域背景色
         */
        bodyBlockBg: string;
        /**
         * 主体区域提升背景色
         */
        colorBgElevated: string;
        /**
         * 主体区域文字色
         */
        bodyBlockColor: string;
        /**
         * 主题色
         */
        colorPrimary: string;
        /**
         * 底部背景色
         */
        footerBg: string;
        /**
         * 底部文字色
         */
        footerColor: string;
        /**
         * 头部背景色
         */
        headerBg: string;
        /**
         * 头部文字色
         */
        headerColor: string;
        /**
         * 侧边背景色
         */
        siderBg: string;
        /**
         * 侧边文字色
         */
        siderColor: string;
    };
    type ThemeConfig = Model.Config & {
        /**
         * 侧边栏项目文字色
         */
        itemColor?: string;
        /**
         * 侧边栏最后一个项目文字色
         */
        lastItemColor?: string;
        /**
         * 侧边栏链接文字色
         */
        linkColor?: string;
        /**
         * 侧边栏链接悬停文字色
         */
        linkHoverColor?: string;
        /**
         * 侧边栏分隔线文字色
         */
        separatorColor?: string;
        /**
         * 主体区域文字占位符色
         */
        colorTextPlaceholder?: string;
        /**
         * 主体区域边框色
         */
        colorBorder?: string;
        /**
         * 主体区域悬停背景色
         */
        bodyBlockHoverBg?: string;
        /**
         * 主体区域文字辅助色
         */
        colorTextSub?: string;
        /**
         * 主体区域表格边框色
         */
        colorTableBorder?: string;
    };
    type ConfigUserInfo = Model.Config & {
        /**
         * 创建人
         */
        createdBy?: number;
        /**
         * 创建时间
         */
        createdTime?: string;
        id?: number;
        /**
         * 最后修改人
         */
        lastModifiedBy?: number;
        /**
         * 最后修改时间
         */
        lastModifiedTime?: string;
        /**
         * 业务唯一标识
         */
        userId?: number;
    };
}
