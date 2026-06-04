import Cookies from "js-cookie";

const MUSIC_U_KEY = "persist_music_u";

/**
 * 登录成功后，从当前 cookie 中读取 MUSIC_U 并持久化到 localStorage
 * 用于 Electron 重启后恢复登录状态
 */
export const persistMusicUCookie = (): void => {
  const musicU = Cookies.get("MUSIC_U");
  if (musicU) {
    localStorage.setItem(MUSIC_U_KEY, musicU);
  }
};

/**
 * 应用启动时，将 localStorage 中的 MUSIC_U 恢复到 cookie
 * 应在发起任何需要认证的请求之前调用
 */
export const restoreMusicUCookie = (): void => {
  const saved = localStorage.getItem(MUSIC_U_KEY);
  if (saved) {
    Cookies.set("MUSIC_U", saved, {
      expires: 365, // 长期有效
      path: "/",
      sameSite: "lax",
    });
  }
};

/**
 * 清除持久化的 MUSIC_U（登出或鉴权失败时调用）
 */
export const clearPersistedMusicUCookie = (): void => {
  localStorage.removeItem(MUSIC_U_KEY);
  Cookies.remove("MUSIC_U", { path: "/" });
};

/**
 * 检查是否有持久化的 MUSIC_U
 */
export const hasPersistedMusicU = (): boolean => {
  return !!localStorage.getItem(MUSIC_U_KEY);
};
