import { useWhyDidYouUpdate } from "ahooks";
import { useEffect, useRef } from "react";
import { playerActions, usePlayer } from "@/stores/use-player";
import { AudioPlayerService } from "@/utils/audio-player-service";

let audioPlayerInstance: AudioPlayerService | null = null;

export const getAudioPlayer = () => {
	if (!audioPlayerInstance) {
		audioPlayerInstance = new AudioPlayerService();
	}
	return audioPlayerInstance;
};

export const useAudioPlayer = () => {
	const playMode = usePlayer.use.playMode();
	const queue = usePlayer.use.queue();
	const currentIndex = usePlayer.use.currentIndex();
	const currentSong = usePlayer.use.currentSong();
	const isPlaying = usePlayer.use.isPlaying();

	const audioPlayerRef = useRef<AudioPlayerService>(getAudioPlayer());

	useWhyDidYouUpdate("useAudioPlayer", { playMode, queue, currentIndex, currentSong, isPlaying });

	useEffect(() => {
		const audioPlayer = audioPlayerRef.current;
		const audio = audioPlayer.getAudio();

		const handleTimeUpdate = () => {
			playerActions.setCurrentTime(audio.currentTime);
		};

		const handleDurationChange = () => {
			playerActions.setDuration(audio.duration);
		};

		const handleEnded = () => {
			if (playMode.repeat === "one") {
				audio.currentTime = 0;
				audio.play();
			} else if (playMode.repeat === "all" || currentIndex < queue.length - 1) {
				playerActions.nextSong();
			} else {
				playerActions.setIsPlaying(false);
			}
		};

		const handleError = (e: ErrorEvent) => {
			console.error("Audio error:", e);
			playerActions.setIsPlaying(false);
		};

		audio.addEventListener("timeupdate", handleTimeUpdate);
		audio.addEventListener("durationchange", handleDurationChange);
		audio.addEventListener("ended", handleEnded);
		audio.addEventListener("error", handleError as any);

		return () => {
			audio.removeEventListener("timeupdate", handleTimeUpdate);
			audio.removeEventListener("durationchange", handleDurationChange);
			audio.removeEventListener("ended", handleEnded);
			audio.removeEventListener("error", handleError as any);
		};
	}, [playMode, queue, currentIndex]);

	useEffect(() => {
		const audioPlayer = audioPlayerRef.current;

		if (currentSong) {
			audioPlayer.loadSong(currentSong).then(() => {
				if (isPlaying) {
					audioPlayer.play();
				}
			});
		}
	}, [currentSong, isPlaying]);

	useEffect(() => {
		const audioPlayer = audioPlayerRef.current;

		if (isPlaying) {
			audioPlayer.play();
		} else {
			audioPlayer.pause();
		}
	}, [isPlaying]);

	return {
		play: () => playerActions.setIsPlaying(true),
		pause: () => playerActions.setIsPlaying(false),
		seek: (time: number) => audioPlayerRef.current.seek(time),
		setVolume: (volume: number) => playerActions.setVolume(volume),
	};
};
