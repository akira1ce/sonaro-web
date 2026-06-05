import { apiGetPlaylistTrackAll } from "./service";
import type { Song } from "./type";

export async function getPlaylistTracks(id: number): Promise<Song[]> {
	const res = await apiGetPlaylistTrackAll({ id });
	if (res.code !== 200) return [];
	return res.songs;
}

export function formatPlayCount(count: number): string {
	if (!count || count === 0) return "0";
	if (count >= 100000000) return `${(count / 100000000).toFixed(1)}亿`;
	if (count >= 10000) return `${(count / 10000).toFixed(1)}万`;
	return count.toString();
}
