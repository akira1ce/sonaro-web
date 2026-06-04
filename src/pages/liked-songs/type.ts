export interface LikedSongItem {
	id: number;
	name: string;
	artists: string;
	album: string;
	albumCover: string;
	duration: number;
}

/* 「service-type」 */

export interface Song {
	id: number;
	name: string;
	ar: Array<{ id: number; name: string }>;
	al: {
		id: number;
		name: string;
		picUrl: string;
	};
	dt: number;
}

export interface LikeListResponse {
	code: number;
	ids: number[];
}

export interface SongDetailResponse {
	code: number;
	songs: Song[];
}
