declare namespace Page {
  type Request<T> = {
    page: number;
    pageSize: number;
  } & T;

  type Response<T> = {
    records: T[];
    total: number;
    size: number;
    current: number;
  };
}
