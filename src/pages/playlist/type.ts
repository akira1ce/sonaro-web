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

export interface PlaylistTrackAllResponse {
	code: number;
	songs: Song[];
}

export interface PlaylistLocationState {
	name?: string;
	cover?: string;
	playCount?: number;
}

export interface ApiGetPlaylistTrackAllReq {
	id: number;
	limit?: number;
	offset?: number;
}
