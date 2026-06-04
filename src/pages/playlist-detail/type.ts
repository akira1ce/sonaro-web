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

/**
 * 从 recommendations 跳转过来时通过 location.state 携带，避免详情页等接口才有信息可显示。
 * 直接访问 URL 时这些字段可能不存在。
 */
export interface PlaylistLocationState {
	name?: string;
	cover?: string;
	playCount?: number;
}
