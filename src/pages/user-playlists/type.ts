export interface UserPlaylistItem {
	id: number;
	name: string;
	cover: string;
	trackCount: number;
	playCount: number;
	creator?: string;
}

export interface ApiGetUserPlaylistCollectReq {
	uid: number;
	limit?: number;
	offset?: number;
}
