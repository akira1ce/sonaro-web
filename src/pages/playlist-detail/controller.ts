/**
 * 「controller」
 * 直接对接 UI 层，完成额外的数据处理逻辑，可能包括
 * 1. 数据校验
 * 2. 数据二次处理, 整理返回给 View 层的基本格式
 * 3. 组件级别的 hooks
 */
import { apiGetPlaylistTrackAll } from "./service";
import type { Song } from "./type";

export async function getPlaylistTracks(id: number): Promise<Song[]> {
	const res = await apiGetPlaylistTrackAll(id);
	if (res.code !== 200) return [];
	return res.songs;
}

export function formatPlayCount(count: number): string {
	if (!count || count === 0) return "0";
	if (count >= 100000000) return `${(count / 100000000).toFixed(1)}亿`;
	if (count >= 10000) return `${(count / 10000).toFixed(1)}万`;
	return count.toString();
}
