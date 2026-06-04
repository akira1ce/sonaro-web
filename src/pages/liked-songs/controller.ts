/**
 * 「controller」
 * 直接对接 UI 层，完成额外的数据处理逻辑，可能包括
 * 1. 数据校验
 * 2. 数据二次处理, 整理返回给 View 层的基本格式
 * 3. 组件级别的 hooks
 */
import { apiGetLikeList, apiGetSongDetail } from "@/services/netease-api";
import type { LikedSongItem, Song } from "./type";

export async function getLikedSongs(uid: number): Promise<LikedSongItem[]> {
	const likeListRes = await apiGetLikeList(uid);

	if (likeListRes.code !== 200 || !likeListRes.ids.length) {
		return [];
	}

	const songIds = likeListRes.ids;
	const batchSize = 100;
	const allSongs: Song[] = [];

	// 分批获取歌曲详情
	for (let i = 0; i < songIds.length; i += batchSize) {
		const batch = songIds.slice(i, i + batchSize);
		const detailRes = await apiGetSongDetail(batch);
		if (detailRes.code === 200) {
			allSongs.push(...detailRes.songs);
		}
	}

	// 转换为 UI 层需要的格式
	return allSongs.map((song) => ({
		id: song.id,
		name: song.name,
		artists: song.ar.map((a) => a.name).join(", "),
		album: song.al.name,
		albumCover: song.al.picUrl,
		duration: song.dt,
	}));
}

export function formatDuration(ms: number): string {
	const seconds = Math.floor(ms / 1000);
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins}:${secs.toString().padStart(2, "0")}`;
}
