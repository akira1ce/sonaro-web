import { createStore, del, get, keys, set } from "idb-keyval";

/** 缓存条目 */
export interface CacheItem {
  data: unknown;
  expire: number;
}

const STORE = createStore("http-cache", "cache");

/** 内存缓存层 */
export const cacheMap = new Map<string, CacheItem>();

// ── 启动时从 IndexedDB 恢复到内存 ──
(async () => {
  try {
    const allKeys = await keys(STORE);
    let restored = 0;
    for (const key of allKeys) {
      const item = await get<CacheItem>(key, STORE);
      if (item && item.expire > Date.now()) {
        cacheMap.set(key as string, item);
        restored++;
      } else {
        await del(key, STORE);
      }
    }
    if (restored > 0) {
      console.log(`[http-cache] Restored ${restored} entries from IndexedDB`);
    }
  } catch (e) {
    console.warn("[http-cache] Failed to hydrate from IndexedDB:", e);
  }
})();

/** 写穿：同时写入内存和 IndexedDB */
export const cacheWriteThrough = (key: string, item: CacheItem) => {
  cacheMap.set(key, item);
  set(key, item, STORE).catch(() => {});
};

/** 双删：同时从内存和 IndexedDB 删除 */
export const cacheDeleteBoth = (key: string) => {
  cacheMap.delete(key);
  del(key, STORE).catch(() => {});
};
