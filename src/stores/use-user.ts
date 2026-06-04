import { Playlist, User } from "@/types/music";
import { createSelectors, createWithImmer } from "@/utils/zustand";

export interface UserState {
	profile: User | null;
	likedSongIds: number[];
	playlists: Playlist[];
}

const getInitialState = (): UserState => ({
	profile: null,
	likedSongIds: [],
	playlists: [],
});

export const useUser = createSelectors(createWithImmer(getInitialState));

const set = useUser.setState;

export const userActions = {
	setProfile(profile: UserState["profile"]) {
		set((state) => {
			state.profile = profile;
		});
	},

	setLikedSongIds(ids: number[]) {
		set((state) => {
			state.likedSongIds = ids;
		});
	},

	setPlaylists(playlists: UserState["playlists"]) {
		set((state) => {
			state.playlists = playlists;
		});
	},

	addLikedSong(id: number) {
		set((state) => {
			state.likedSongIds.push(id);
		});
	},

	removeLikedSong(id: number) {
		set((state) => {
			state.likedSongIds = state.likedSongIds.filter((songId) => songId !== id);
		});
	},

	clear() {
		set((state) => {
			state.profile = null;
			state.likedSongIds = [];
			state.playlists = [];
		});
	},
};
