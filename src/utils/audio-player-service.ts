import { apiGetSongUrl } from "@/services/netease-api";
import { Song } from "@/types/music";

export class AudioPlayerService {
	private audio: HTMLAudioElement;
	private currentSongId: number | null = null;

	constructor() {
		this.audio = new Audio();
		this.audio.volume = 1;
	}

	async loadSong(song: Song) {
		if (this.currentSongId === song.id) return;

		try {
			const urlRes = await apiGetSongUrl(song.id, "exhigh");
			if (urlRes.code === 200 && urlRes.data[0]?.url) {
				this.audio.src = urlRes.data[0].url;
				this.currentSongId = song.id;
				this.audio.load();
			} else {
				throw new Error("Failed to get song URL");
			}
		} catch (error) {
			console.error("Failed to load song:", error);
			throw error;
		}
	}

	async play() {
		try {
			await this.audio.play();
		} catch (error) {
			console.error("Failed to play:", error);
			throw error;
		}
	}

	pause() {
		this.audio.pause();
	}

	seek(time: number) {
		this.audio.currentTime = time;
	}

	setVolume(volume: number) {
		this.audio.volume = Math.max(0, Math.min(1, volume));
	}

	getAudio() {
		return this.audio;
	}

	getCurrentTime() {
		return this.audio.currentTime;
	}

	getDuration() {
		return this.audio.duration;
	}

	destroy() {
		this.audio.pause();
		this.audio.src = "";
		this.currentSongId = null;
	}
}
