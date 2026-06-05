import { apiGetUserPlaylistCollect } from "./service";
import type { UserPlaylistItem } from "./type";

export async function getUserPlaylists(uid: number): Promise<UserPlaylistItem[]> {
	const res = await apiGetUserPlaylistCollect({ uid });

	if (res.code !== 200) {
		return [];
	}

	return res.playlist.map((playlist) => ({
		id: playlist.id,
		name: playlist.name,
		cover: playlist.picUrl || playlist.coverImgUrl || "",
		trackCount: playlist.trackCount,
		playCount: playlist.playcount || playlist.playCount || 0,
		creator: playlist.creator?.nickname,
	}));
}

export function formatPlayCount(count: number): string {
	if (!count || count === 0) return "0";
	if (count >= 100000000) return `${(count / 100000000).toFixed(1)}亿`;
	if (count >= 10000) return `${(count / 10000).toFixed(1)}万`;
	return count.toString();
}
