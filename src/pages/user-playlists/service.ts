import type { UserPlaylistResponse } from "@/types/music";
import { get } from "@/utils/http";
import type { ApiGetUserPlaylistCollectReq } from "./type";

/** 获取用户收藏的歌单列表 */
export async function apiGetUserPlaylistCollect(params: ApiGetUserPlaylistCollectReq) {
	return get<UserPlaylistResponse>("/user/playlist/collect", { params, cache: true, cacheTime: 6000 * 60 * 2 });
}
