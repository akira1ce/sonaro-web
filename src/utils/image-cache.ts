const CACHE_NAME = "sonaro-images";
const MAX_ENTRIES = 300;

let cachePromise: Promise<Cache> | null = null;

const getCache = (): Promise<Cache> => {
  if (!cachePromise) {
    cachePromise = caches.open(CACHE_NAME);
  }
  return cachePromise;
};

/**
 * 从 Cache Storage 获取已缓存的图片 blob URL
 * 返回 null 表示未命中
 */
export const getCachedImageUrl = async (url: string): Promise<string | null> => {
  try {
    const cache = await getCache();
    const cached = await cache.match(url);
    if (!cached) return null;
    const blob = await cached.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
};

/**
 * 将图片响应存入 Cache Storage
 */
export const cacheImageResponse = async (url: string, response: Response): Promise<void> => {
  try {
    const cache = await getCache();

    // 达到容量上限时，淘汰最旧的一条
    const keys = await cache.keys();
    if (keys.length >= MAX_ENTRIES) {
      await cache.delete(keys[0]);
    }

    await cache.put(url, response.clone());
  } catch {
    // 静默失败，不影响正常渲染
  }
};

/**
 * 获取图片：缓存命中返回 blob URL，否则 fetch 并缓存后返回 blob URL
 */
export const fetchImage = async (url: string): Promise<string> => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch image: ${response.status}`);
  await cacheImageResponse(url, response.clone());
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
