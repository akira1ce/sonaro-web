export interface Song {
	id: number;
	name: string;
	ar: Artist[];
	al: Album;
	dt: number;
	fee?: number;
	mv?: number;
	publishTime?: number;
}

export interface SongItem {
	id: number;
	name: string;
	artists: string;
	album: string;
	albumCover: string;
	duration: number;
}

export interface Artist {
	id: number;
	name: string;
	picUrl?: string;
	alias?: string[];
}

export interface Album {
	id: number;
	name: string;
	picUrl: string;
	publishTime?: number;
}

export interface Playlist {
	id: number;
	name: string;
	coverImgUrl?: string;
	picUrl?: string;
	description?: string;
	trackCount: number;
	playCount?: number;
	playcount?: number;
	creator: User;
	tracks?: Song[];
	tags?: string[];
}

export interface User {
	userId: number;
	nickname: string;
	avatarUrl: string;
	signature?: string;
	backgroundUrl?: string;
}

export interface Comment {
	commentId: number;
	user: User;
	content: string;
	time: number;
	likedCount: number;
	liked: boolean;
	beReplied?: BeReplied[];
}

export interface BeReplied {
	user: User;
	content: string;
}

export interface SongUrl {
	id: number;
	url: string;
	br: number;
	size: number;
	type: string;
	level: string;
}

export interface QRKeyResponse {
	code: number;
	data: {
		code: number;
		unikey: string;
		qrimg: string;
	};
}

export interface QRCreateResponse {
	code: number;
	data: {
		qrurl: string;
		qrimg: string;
	};
}

export interface QRCheckResponse {
	code: number;
	cookie: string;
	message: string;
}

export interface LikeListResponse {
	code: number;
	ids: number[];
	checkPoint: number;
}

export interface UserPlaylistResponse {
	code: number;
	playlist: Playlist[];
	more: boolean;
}

export interface RecommendResourceResponse {
	code: number;
	recommend: Playlist[];
}

export interface RecommendSongsResponse {
	code: number;
	data: {
		dailySongs: Song[];
		recommendReasons: Array<{
			songId: number;
			reason: string;
		}>;
	};
}

export interface IntelligenceListResponse {
	code: number;
	data: Song[];
}

export interface CommentResponse {
	code: number;
	total: number;
	hotComments: Comment[];
	comments: Comment[];
	more: boolean;
}

export interface SongUrlResponse {
	code: number;
	data: SongUrl[];
}

export interface SongDetailResponse {
	code: number;
	songs: Song[];
	privileges: Array<{
		id: number;
		fee: number;
		st: number;
	}>;
}

export interface LyricResponse {
	code: number;
	lrc?: { lyric?: string };
	tlyric?: { lyric?: string };
	romalrc?: { lyric?: string };
}

export interface PlayMode {
	shuffle: boolean;
	repeat: "off" | "one" | "all";
}
