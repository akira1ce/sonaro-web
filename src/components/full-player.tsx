import "@applemusic-like-lyrics/core/style.css";
import { type LyricLine, parseLrc } from "@applemusic-like-lyrics/lyric";
import { LyricPlayer } from "@applemusic-like-lyrics/react";
import { useWhyDidYouUpdate } from "ahooks";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useAudioPlayer } from "@/hooks/use-audio-player";
import { apiGetLyric } from "@/services/netease-api";
import { playerActions, usePlayer } from "@/stores/use-player";
import { MediaActions } from "./media-actions";
import { MediaProcess } from "./media-process";
import { IconButton } from "./ui/icon-button";

export const FullPlayer = () => {
	const isOpen = usePlayer.use.isFullPlayerOpen();
	const currentSong = usePlayer.use.currentSong();
	const isPlaying = usePlayer.use.isPlaying();
	const currentTime = usePlayer.use.currentTime();
	const { seek } = useAudioPlayer();

	console.log("akira.full-player");

	const [lyricLines, setLyricLines] = useState<LyricLine[]>([]);
	const [showLyric, setShowLyric] = useState(isOpen);

	useWhyDidYouUpdate("FullPlayer", { isOpen, currentSong, isPlaying, currentTime, showLyric, lyricLines, seek });

	useEffect(() => {
		if (!isOpen || !currentSong) return;

		let cancelled = false;
		apiGetLyric(currentSong.id)
			.then((res) => {
				if (cancelled) return;
				const lrc = res.lrc?.lyric;
				setLyricLines(lrc ? parseLrc(lrc) : []);
			})
			.catch((err) => {
				console.error("Failed to load lyrics:", err);
				if (!cancelled) setLyricLines([]);
			});

		return () => {
			cancelled = true;
		};
	}, [isOpen, currentSong?.id]);

	useEffect(() => {
		if (!isOpen) return;
		const handler = (e: KeyboardEvent) => {
			if (e.key === "Escape") playerActions.closeFullPlayer();
		};
		window.addEventListener("keydown", handler);
		return () => window.removeEventListener("keydown", handler);
	}, [isOpen]);

	useEffect(() => {
		if (isOpen) setShowLyric(isOpen);
		else setTimeout(() => setShowLyric(isOpen), 200);
	}, [isOpen]);

	return (
		<motion.div
			className="bg-background fixed inset-0 z-100 flex"
			variants={{
				closed: { opacity: 0, y: "100%", scale: 0.98, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
				open: { opacity: 1, y: "0%", scale: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
			}}
			initial="closed"
			animate={isOpen ? "open" : "closed"}
		>
			<IconButton
				onClick={playerActions.closeFullPlayer}
				size="lg"
				className="absolute top-10 left-6 z-10"
				title="Close"
			>
				<ChevronDown className="h-6 w-6" />
			</IconButton>

			{currentSong && (
				<div className="flex flex-1 flex-col items-center justify-center gap-4 p-12">
					<img
						src={currentSong.al.picUrl}
						alt={currentSong.al.name}
						className="aspect-square w-2/3 max-w-md rounded-2xl object-cover shadow-2xl"
					/>
					<div className="w-full max-w-md text-center">
						<h2 className="truncate text-2xl font-bold">{currentSong.name}</h2>
						<p className="text-foreground-muted mt-1 truncate text-base">
							{currentSong.ar.map((a) => a.name).join(", ")}
						</p>
					</div>

					<div className="flex w-full max-w-md flex-col items-center justify-center gap-10">
						<MediaProcess />
						<MediaActions size="large" />
					</div>
				</div>
			)}

			{showLyric && (
				<div className="full-player-lyrics flex flex-1 items-center overflow-hidden">
					{lyricLines.length > 0 ? (
						<LyricPlayer
							lyricLines={lyricLines}
							currentTime={Math.floor(currentTime * 1000)}
							playing={isPlaying}
							isSeeking
							enableSpring
							enableBlur
							enableScale
							alignPosition={0.4}
							alignAnchor="center"
							style={{ width: "100%", height: "100%" }}
							onLyricLineClick={(e) => {
								const line = lyricLines[e.lineIndex];
								if (line) seek(line.startTime / 1000);
							}}
						/>
					) : (
						<div className="text-foreground-muted flex h-full w-full items-center justify-center text-base">
							No lyrics
						</div>
					)}
				</div>
			)}
		</motion.div>
	);
};
