import objectPath from 'object-path';
function initStorage(store: Storage, storeKey = 'dg-videotex-data') {
  return {
    set: function (key: string, value: any) {
      if (!store) {
        return;
      }
      const app = this.get() || {};
      objectPath.set(app, key, value);
      if (!value) {
        return;
      }
      store.setItem(storeKey, JSON.stringify(app));
    },
    get: function (key?: string) {
      if (!store) {
        return;
      }

      const value = store.getItem(storeKey);
      if (!value) return;
      const app = JSON.parse(value) || {};
      if (key) {
        return objectPath.get(app, key);
      }

      return app;
    },
    del: function (key: string) {
      if (!store) {
        return;
      }
      const app = this.get(storeKey) || {};
      objectPath.del(app, key);
      store.setItem(storeKey, JSON.stringify(app));
    },
    clear: function () {
      store.clear();
    },
  };
}
const storage = {
  session: initStorage(sessionStorage),
  local: initStorage(localStorage),
};
export default storage;
