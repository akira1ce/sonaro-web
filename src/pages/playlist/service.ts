import { get } from "@/utils/http";
import type { ApiGetPlaylistTrackAllReq, PlaylistTrackAllResponse } from "./type";

/** 获取播放列表的所有歌曲 */
export async function apiGetPlaylistTrackAll(params: ApiGetPlaylistTrackAllReq) {
	return get<PlaylistTrackAllResponse>("/playlist/track/all", { params, cache: true, cacheTime: 6000 * 60 * 2 });
}
