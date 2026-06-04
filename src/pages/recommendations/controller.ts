/**
 * 「controller」
 * 直接对接 UI 层，完成额外的数据处理逻辑，可能包括
 * 1. 数据校验
 * 2. 数据二次处理, 整理返回给 View 层的基本格式
 * 3. 组件级别的 hooks
 */
import type { SongItem } from "@/types/music";
import { apiGetRecommendResource, apiGetRecommendSongs } from "./service";
import type { RecommendPlaylistItem } from "./type";

export async function getRecommendedPlaylists(): Promise<RecommendPlaylistItem[]> {
	const res = await apiGetRecommendResource();

	if (res.code !== 200) {
		return [];
	}

	return res.recommend.map((playlist) => ({
		id: playlist.id,
		name: playlist.name,
		cover: playlist.picUrl || playlist.coverImgUrl || "",
		playCount: playlist.playcount || playlist.playCount || 0,
	}));
}

export async function getRecommendedSongs(): Promise<SongItem[]> {
	const res = await apiGetRecommendSongs();

	if (res.code !== 200) {
		return [];
	}

	return res.data.dailySongs.map((song) => ({
		id: song.id,
		name: song.name,
		artists: song.ar.map((a) => a.name).join(", "),
		album: song.al.name,
		albumCover: song.al.picUrl,
		duration: song.dt,
	}));
}

export function formatPlayCount(count: number): string {
	if (!count || count === 0) return "0";
	if (count >= 100000000) return `${(count / 100000000).toFixed(1)}亿`;
	if (count >= 10000) return `${(count / 10000).toFixed(1)}万`;
	return count.toString();
}

export function formatDuration(ms: number): string {
	const seconds = Math.floor(ms / 1000);
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins}:${secs.toString().padStart(2, "0")}`;
}
