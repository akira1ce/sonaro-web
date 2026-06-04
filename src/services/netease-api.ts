import type {
	CommentResponse,
	IntelligenceListResponse,
	LikeListResponse,
	LyricResponse,
	SongDetailResponse,
	SongUrlResponse,
	UserPlaylistResponse,
} from "@/types/music";
import { get } from "@/utils/http";

/** 获取用户歌单 */
export async function apiGetUserPlaylists(uid: number, limit = 30, offset = 0) {
	return get<UserPlaylistResponse>(`/user/playlist?uid=${uid}&limit=${limit}&offset=${offset}`);
}

/** 获取用户喜欢的歌曲列表 */
export async function apiGetLikeList(uid: number) {
	return get<LikeListResponse>(`/likelist?uid=${uid}&timestamp=${Date.now()}`);
}

/** 喜欢/取消喜欢歌曲 */
export async function apiLikeSong(id: number, like = true) {
	return get(`/like?id=${id}&like=${like}&timestamp=${Date.now()}`);
}

/** 获取歌曲 URL */
export async function apiGetSongUrl(
	id: number | number[],
	level: "standard" | "higher" | "exhigh" | "lossless" | "hires" = "exhigh"
) {
	const ids = Array.isArray(id) ? id.join(",") : id;
	return get<SongUrlResponse>(`/song/url/v1?id=${ids}&level=${level}&timestamp=${Date.now()}`);
}

/** 获取歌曲详情 */
export async function apiGetSongDetail(ids: number | number[]) {
	const idStr = Array.isArray(ids) ? ids.join(",") : ids;
	return get<SongDetailResponse>(`/song/detail?ids=${idStr}&timestamp=${Date.now()}`);
}

/** 获取歌词 */
export async function apiGetLyric(id: number) {
	return get<LyricResponse>(`/lyric?id=${id}&timestamp=${Date.now()}`);
}

/** 获取音乐评论 */
export async function apiGetMusicComment(id: number, limit = 20, offset = 0, before?: number) {
	let url = `/comment/music?id=${id}&limit=${limit}&offset=${offset}`;
	if (before) url += `&before=${before}`;
	return get<CommentResponse>(url);
}

/** 获取智能播放列表 */
export async function apiGetIntelligenceList(id: number, pid: number, sid?: number) {
	let url = `/playmode/intelligence/list?id=${id}&pid=${pid}&timestamp=${Date.now()}`;
	if (sid) url += `&sid=${sid}`;
	return get<IntelligenceListResponse>(url);
}
