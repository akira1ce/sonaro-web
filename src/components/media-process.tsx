import { memo } from "react";
import { useAudioPlayer } from "@/hooks/use-audio-player";
import { usePlayer } from "@/stores/use-player";

const formatTime = (seconds: number) => {
	if (!isFinite(seconds)) return "0:00";
	const mins = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const MediaProcess = memo(() => {
	const currentTime = usePlayer.use.currentTime();
	const duration = usePlayer.use.duration();
	const { seek } = useAudioPlayer();

	const percent = duration > 0 ? (currentTime / duration) * 100 : 0;

	const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
		const rect = e.currentTarget.getBoundingClientRect();
		const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
		seek(ratio * duration);
	};

	return (
		<div className="flex w-full max-w-2xl items-center space-x-2">
			<span className="text-foreground-muted text-xs">{formatTime(currentTime)}</span>
			<div
				className="group bg-foreground-subtle relative h-1 flex-1 cursor-pointer rounded-full"
				onClick={handleProgressClick}
			>
				<div
					className="bg-foreground pointer-events-none absolute h-full rounded-full"
					style={{ width: `${percent}%` }}
				/>
				<div
					className="bg-foreground pointer-events-none absolute top-1/2 h-3 w-3 -translate-1/2 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
					style={{ left: `${percent}%` }}
				/>
			</div>
			<span className="text-foreground-muted text-xs">{formatTime(duration)}</span>
		</div>
	);
});
