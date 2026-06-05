import { useMemoizedFn } from "ahooks";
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

/**
 * 副作用组件 —— 在 MainLayout 中仅渲染一次，避免多个 useAudioPlayer 调用
 * 导致 loadSong / 事件监听重复执行。
 */
export const AudioPlayerCore = () => {
	const playMode = usePlayer.use.playMode();
	const queue = usePlayer.use.queue();
	const currentIndex = usePlayer.use.currentIndex();
	const currentSong = usePlayer.use.currentSong();
	const isPlaying = usePlayer.use.isPlaying();

	const audioPlayerRef = useRef<AudioPlayerService>(getAudioPlayer());
	const isPlayingRef = useRef(isPlaying);
	isPlayingRef.current = isPlaying;

	// 1. 音频事件监听（ended / timeupdate / durationchange / error）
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

	// 2. 切换歌曲时加载音频
	useEffect(() => {
		const audioPlayer = audioPlayerRef.current;

		if (currentSong) {
			audioPlayer.loadSong(currentSong).then(() => {
				// 使用 ref 避免 stale closure：load 完成时根据最新 isPlaying 决定是否播放
				if (isPlayingRef.current) {
					audioPlayer.play();
				}
			});
		}
	}, [currentSong?.id]);

	// 3. 播放/暂停切换
	useEffect(() => {
		const audioPlayer = audioPlayerRef.current;

		if (isPlaying) {
			audioPlayer.play();
		} else {
			audioPlayer.pause();
		}
	}, [isPlaying]);

	return null;
};

/**
 * 轻量 hook —— 仅供组件获取播放控制方法。
 * 副作用由 AudioPlayerCore 统一管理。
 */
export const useAudioPlayer = () => {
	const audioPlayerRef = useRef<AudioPlayerService>(getAudioPlayer());

	const play = useMemoizedFn(() => playerActions.setIsPlaying(true));
	const pause = useMemoizedFn(() => playerActions.setIsPlaying(false));
	const seek = useMemoizedFn((time: number) => audioPlayerRef.current.seek(time));
	const setVolume = useMemoizedFn((volume: number) => playerActions.setVolume(volume));

	return { play, pause, seek, setVolume };
};
