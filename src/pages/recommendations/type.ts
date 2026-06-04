export interface RecommendPlaylistItem {
	id: number;
	name: string;
	cover: string;
	playCount: number;
}

/* 「service-type」 */

export interface Playlist {
	id: number;
	name: string;
	picUrl?: string;
	coverImgUrl?: string;
	playcount?: number;
	playCount?: number;
}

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

export interface RecommendResourceResponse {
	code: number;
	recommend: Playlist[];
}

export interface RecommendSongsResponse {
	code: number;
	data: {
		dailySongs: Song[];
	};
}
