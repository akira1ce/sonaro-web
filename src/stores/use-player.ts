import type { PlayMode, Song } from "@/types/music";
import { createSelectors, createWithImmer } from "@/utils/zustand";

export interface PlayerState {
	currentSong: Song | null;
	queue: Song[];
	currentIndex: number;
	isPlaying: boolean;
	volume: number;
	currentTime: number;
	duration: number;
	playMode: PlayMode;
	isHeartMode: boolean;
	isFullPlayerOpen: boolean;
}

const getInitialState = (): PlayerState => ({
	currentSong: null,
	queue: [],
	currentIndex: -1,
	isPlaying: false,
	volume: 1,
	currentTime: 0,
	duration: 0,
	playMode: {
		shuffle: false,
		repeat: "off",
	},
	isHeartMode: false,
	isFullPlayerOpen: false,
});

export const usePlayer = createSelectors(createWithImmer(getInitialState));

const set = usePlayer.setState;
const get = usePlayer.getState;

export const playerActions = {
	setCurrentSong(song: Song | null) {
		set((state) => {
			state.currentSong = song;
		});
	},

	setQueue(queue: Song[]) {
		set((state) => {
			state.queue = queue;
		});
	},

	addToQueue(song: Song) {
		set((state) => {
			state.queue.push(song);
		});
	},

	removeFromQueue(index: number) {
		set((state) => {
			state.queue.splice(index, 1);
		});
	},

	setCurrentIndex(index: number) {
		set((state) => {
			state.currentIndex = index;
		});
	},

	setIsPlaying(isPlaying: boolean) {
		set((state) => {
			state.isPlaying = isPlaying;
		});
	},

	setVolume(volume: number) {
		set((state) => {
			state.volume = Math.max(0, Math.min(1, volume));
		});
	},

	setCurrentTime(time: number) {
		set((state) => {
			state.currentTime = time;
		});
	},

	setDuration(duration: number) {
		set((state) => {
			state.duration = duration;
		});
	},

	toggleShuffle() {
		set((state) => {
			state.playMode.shuffle = !state.playMode.shuffle;
		});
	},

	setRepeat(repeat: PlayerState["playMode"]["repeat"]) {
		set((state) => {
			state.playMode.repeat = repeat;
		});
	},

	setIsHeartMode(isHeartMode: boolean) {
		set((state) => {
			state.isHeartMode = isHeartMode;
		});
	},

	nextSong() {
		const { queue, currentIndex, playMode } = get();
		if (queue.length === 0) return;

		const nextIndex = playMode.shuffle ? Math.floor(Math.random() * queue.length) : (currentIndex + 1) % queue.length;

		set((state) => {
			state.currentIndex = nextIndex;
			state.currentSong = queue[nextIndex];
			state.currentTime = 0;
		});
	},

	previousSong() {
		const { queue, currentIndex } = get();
		if (queue.length === 0) return;

		const prevIndex = currentIndex <= 0 ? queue.length - 1 : currentIndex - 1;
		set((state) => {
			state.currentIndex = prevIndex;
			state.currentSong = queue[prevIndex];
			state.currentTime = 0;
		});
	},

	playSong(song: Song, queue?: Song[]) {
		const currentQueue = queue || get().queue;
		const index = currentQueue.findIndex((s) => s.id === song.id);

		set((state) => {
			state.currentSong = song;
			state.queue = currentQueue;
			state.currentIndex = index >= 0 ? index : 0;
			state.isPlaying = true;
			state.currentTime = 0;
		});
	},

	openFullPlayer() {
		set((state) => {
			state.isFullPlayerOpen = true;
		});
	},

	closeFullPlayer() {
		set((state) => {
			state.isFullPlayerOpen = false;
		});
	},
};
