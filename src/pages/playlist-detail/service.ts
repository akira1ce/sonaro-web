import { get } from "@/utils/http";
import type { PlaylistTrackAllResponse } from "./type";

/** 获取播放列表的所有歌曲 */
export async function apiGetPlaylistTrackAll(
	id: number,
	limit?: number,
	offset = 0
): Promise<PlaylistTrackAllResponse> {
	let url = `/playlist/track/all?id=${id}&offset=${offset}&timestamp=${Date.now()}`;
	if (limit !== undefined) url += `&limit=${limit}`;
	return get(url);
}
