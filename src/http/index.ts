// import { AppStore, Toast } from '@store/index';
// import dconsole from '@utils/dconsole';
import AppController from '@/store/app.store';
import { UrlParse } from '@/utils';
import axios, {
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import _ from 'lodash';
import type { CodeType } from './code';
import { message } from 'antd';

type ApiResponse<T = dgAny> = {
  code?: CodeType;
  success: boolean;
  data?: T;
  message?: string;
};
type ExportApiResponse = {
  success: boolean;
  data?: { blob: Blob; name?: string; nextPage?: number };
  error?: string;
};
type ConfigType = AxiosRequestConfig<dgAny> | undefined;
// 定义错误状态码和消息的映射
const ErrorMessages = {
  BadRequest: '请求错误',
  Unauthorized: '未授权',
  Forbidden: '禁止访问',
  NotFound: '404',
  InternalServerError: '服务器内部错误',
  BadGateway: '网关错误',
  Timeout: '请求超时',
  UnknownError: '未知错误',
  NetworkError: '网络异常',
};
// 创建 Axios 实例
const instance = axios.create({
  baseURL: '/api',
  timeout: 2 * 60 * 1000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 统一的HTTP错误处理函数
function handleHttpError(errorMessage: string, code?: number): string {
  // 根据HTTP状态码设置相应的错误信息
  if (code) {
    switch (code) {
      case 400:
        errorMessage = errorMessage || ErrorMessages.BadRequest;
        break;
      case 401:
        errorMessage = `未登录或登录已失效`;
        AppController.clear();
        break;
      case 409:
        errorMessage = errorMessage || `409`;
        break;
      case 500:
        errorMessage = errorMessage || ErrorMessages.InternalServerError;
        break;
      default:
        errorMessage = errorMessage || ErrorMessages.NetworkError;
        break;
    }
  }

  // 显示错误消息
  message.destroy();
  message.error(errorMessage);
  return errorMessage;
}
// 请求拦截器
instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    config.headers.Authorization = AppController.store.token;
    return config;
  },
  error => {
    return Promise.resolve({ success: false, error: error.message });
  },
);

// 响应拦截器
instance.interceptors.response.use(
  response => {
    if (response.config.responseType === 'blob') {
      const success = response.status === 200;
      if (success) {
        const data: ExportApiResponse['data'] = { blob: response.data };
        const disposition = response.headers['content-disposition'] || '';
        if (disposition) {
          const name = decodeURIComponent(
            disposition.split('=')[1].replace(/(^")|("$)/g, ''),
          );
          if (name) {
            data.name = name;
            const [page = 1, total = 1] = name
              .replace(/\.\w+$/, '')
              .split('-')
              .slice(-2)
              .map(Number);
            const nextPage = _.add(total, -page);
            if (nextPage > 0) {
              data.nextPage = page + 1;
            }
          }
        }
        return {
          success,
          data,
        };
      }
    }
    const code = response?.data?.code;
    const success = code === 'SUCCESS';
    if (!success) {
      message.destroy();
      message.error(response?.data?.message);
      return {
        success,
        ...(response?.data || {}),
      };
    }
    return { success, ...(response?.data || {}) };
  },
  error => {
    let errorMessage: string = ErrorMessages.UnknownError;

    // 新增：识别用户主动取消请求
    if (
      error.name === 'CanceledError' ||
      error.name === 'AbortError' ||
      error.code === 'ECONNABORTED'
    ) {
      // 保留原始错误名称，便于上层组件识别
      return Promise.reject({ ...error, isCancel: true });
    }
    if (error.message.includes('timeout')) {
      errorMessage = ErrorMessages.Timeout;
      return Promise.resolve({ success: false, error: errorMessage });
    }
    if (error.message.includes('Network Error')) {
      errorMessage = ErrorMessages.NetworkError;
      return Promise.resolve({ success: false, error: errorMessage });
    }
    const code = error.response.status;

    // 处理blob类型的错误响应
    if (error.response?.data instanceof Blob) {
      return new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = e => {
          try {
            // 尝试将blob内容解析为JSON
            const resError = JSON.parse(e.target?.result as string) || {};
            errorMessage = resError.message || ErrorMessages.UnknownError;
          } catch (e) {
            console.error('Failed to parse error response:', e);
            // 如果解析失败，使用通用错误信息
            errorMessage = ErrorMessages.UnknownError;
          }
          // 调用统一的错误处理函数
          const finalError = handleHttpError(errorMessage, code);
          resolve({ success: false, error: finalError });
        };
        reader.readAsText(error.response.data);
      });
    }
    const resError = error.response?.data || {};
    errorMessage = resError.message;
    const finalError = handleHttpError(errorMessage, code);
    return Promise.resolve({ success: false, error: finalError });
  },
);

const Http = {
  get uid() {
    return Math.random().toString(36).slice(2);
  },
  getFullUrl(path: string) {
    return instance.getUri() + path;
  },
  sleep(ss: number) {
    return new Promise(resolve => {
      const timer = setTimeout(() => {
        clearTimeout(timer);
        resolve(true);
      }, ss * 1000);
    });
  },
  get<T extends keyof ApiMap>(
    url: T,
    params?: ApiMap[T]['request'],
    config?: ConfigType,
  ): Promise<ApiResponse<ApiMap[T]['response']>> {
    return instance.get(url, { ...config, params: params || {} });
  },
  delete<T extends keyof ApiMap>(
    url: T,
    params?: ApiMap[T]['request'],
    config?: ConfigType,
  ): Promise<ApiResponse<ApiMap[T]['response']>> {
    return instance.delete(url, { ...config, params: params || {} });
  },
  post<T extends keyof ApiMap>(
    url: T,
    data?: ApiMap[T]['request'],
    config?: ConfigType,
  ): Promise<ApiResponse<ApiMap[T]['response']>> {
    return instance.post(url, data || {}, config);
  },
  upload(
    data: Record<string, string | Blob>,
  ): Promise<ApiResponse<{ filePath: string; fileId: string }>> {
    const formData = new FormData();
    Object.keys(data).forEach((key: string) => {
      formData.append(key, data[key]);
    });
    return instance.post('/common/uploadFile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  async export<T extends keyof ApiMap>(
    url: T,
    params?: ApiMap[T]['request'],
    config?: ConfigType,
  ): Promise<ExportApiResponse[]> {
    const response: ExportApiResponse[] = [];
    const urlParse = new UrlParse(url);
    async function _get(page: number) {
      urlParse.setParams('page', page.toString());
      const res = await instance.get<dgAny, ExportApiResponse, dgAny>(
        urlParse.toString() as string,
        {
          ...config,
          responseType: 'blob',
          params: params || {},
        },
      );
      if (!res.success) {
        throw new Error(res.error || '下载失败');
      }
      if (res.data?.blob) {
        if (window.navigator.msSaveOrOpenBlob) {
          window.navigator.msSaveOrOpenBlob(res.data.blob, res.data.name);
        } else {
          const elink = document.createElement('a');
          elink.download = res.data.name || Http.uid;
          elink.style.display = 'none';
          elink.href = URL.createObjectURL(res.data.blob);
          document.body.appendChild(elink);
          elink.click();
          document.body.removeChild(elink);
          response.push(res);
        }
      }
      if (res.data?.nextPage) {
        message.success(
          `${res.data.name} 已下载 正在下载第${res.data?.nextPage}文件`,
        );
        await _get(res.data?.nextPage);
      } else {
        message.success(`${res.data?.name || ''} 已下载`);
      }
    }
    await _get(1);
    return response;
  },
};

export default Http;
