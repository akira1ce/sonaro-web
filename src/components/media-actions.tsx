import { Heart, Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward } from "lucide-react";
import { memo } from "react";
import { useAudioPlayer } from "@/hooks/use-audio-player";
import { apiLikeSong } from "@/services/netease-api";
import { playerActions, usePlayer } from "@/stores/use-player";
import { userActions, useUser } from "@/stores/use-user";
import { cn } from "@/utils/cn";
import { IconButton } from "./ui/icon-button";

export interface MediaActionsProps {
	size?: "normal" | "small" | "large";
}

const ICON_SIZE_MAP = {
	small: "size-4",
	normal: "size-5",
	large: "size-6",
} as const;

const MAIN_ICON_SIZE_MAP = {
	small: "size-5",
	normal: "size-6",
	large: "size-7",
} as const;

const GAP_MAP = {
	small: "space-x-1",
	normal: "space-x-2",
	large: "space-x-4",
};

export const MediaActions = memo((props: MediaActionsProps) => {
	const { size = "normal" } = props;

	const isPlaying = usePlayer.use.isPlaying();
	const playMode = usePlayer.use.playMode();
	const currentSong = usePlayer.use.currentSong();

	const likedSongIds = useUser.use.likedSongIds();
	const profile = useUser((s) => s.profile);

	console.log("akira.media-actions");

	const { play, pause } = useAudioPlayer();

	if (!currentSong) return null;

	const isLiked = likedSongIds.includes(currentSong.id);

	const iconSize = ICON_SIZE_MAP[size];
	const mainIconSize = MAIN_ICON_SIZE_MAP[size];
	const gap = GAP_MAP[size];

	const toggleRepeat = () => {
		const modes: Array<"off" | "one" | "all"> = ["off", "one", "all"];
		const currentIndex = modes.indexOf(playMode.repeat);
		playerActions.setRepeat(modes[(currentIndex + 1) % modes.length]);
	};

	const handleLike = async () => {
		if (!profile) return;
		try {
			if (isLiked) {
				await apiLikeSong(currentSong.id, false);
				userActions.removeLikedSong(currentSong.id);
			} else {
				await apiLikeSong(currentSong.id, true);
				userActions.addLikedSong(currentSong.id);
			}
		} catch (error) {
			console.error("Failed to like/unlike song:", error);
		}
	};

	return (
		<div className={cn("flex items-center", gap)}>
			<IconButton onClick={playerActions.toggleShuffle} size="sm">
				<Shuffle className={cn(iconSize, playMode.shuffle ? "text-foreground" : "text-foreground-muted")} />
			</IconButton>

			<IconButton onClick={playerActions.previousSong} size="sm">
				<SkipBack className={cn(iconSize, "text-foreground")} />
			</IconButton>

			<IconButton
				onClick={() => (isPlaying ? pause() : play())}
				size="lg"
				className="bg-foreground hover:bg-foreground/80"
			>
				{isPlaying ? (
					<Pause className={cn(mainIconSize, "text-background")} />
				) : (
					<Play className={cn(mainIconSize, "text-background")} />
				)}
			</IconButton>

			<IconButton onClick={playerActions.nextSong} size="sm">
				<SkipForward className={cn(iconSize, "text-foreground")} />
			</IconButton>

			<IconButton onClick={toggleRepeat} size="sm">
				{playMode.repeat === "off" && <Repeat className={cn(iconSize, "text-foreground-muted")} />}
				{playMode.repeat === "all" && <Repeat className={cn(iconSize, "text-foreground")} />}
				{playMode.repeat === "one" && <Repeat1 className={cn(iconSize, "text-foreground")} />}
			</IconButton>

			<IconButton onClick={handleLike} size="md">
				<Heart className={cn(iconSize, isLiked ? "fill-red-500 text-red-500" : "text-foreground-subtle")} />
			</IconButton>
		</div>
	);
});
