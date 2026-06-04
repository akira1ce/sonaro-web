import { playerActions, usePlayer } from "@/stores/use-player";
import { MediaActions } from "./media-actions";
import { MediaProcess } from "./media-process";

export const MiniPlayer = () => {
	const currentSong = usePlayer.use.currentSong();

	console.log("akira.mini-player");

	if (!currentSong) return null;

	return (
		<div className="bg-foreground/5 shadow-foreground/10 absolute bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 rounded-2xl px-4 py-3 shadow-xl backdrop-blur-md">
			<div className="flex items-center justify-between">
				<div className="flex min-w-0 flex-1 items-center space-x-4">
					<button type="button" onClick={playerActions.openFullPlayer} className="focus:outline-none" title="Expand">
						<img
							src={currentSong.al.picUrl}
							alt={currentSong.al.name}
							className="h-14 w-14 cursor-pointer rounded-lg object-cover transition-transform hover:scale-105"
						/>
					</button>
					<div className="min-w-0 flex-1">
						<p className="text-foreground truncate text-sm font-medium">{currentSong.name}</p>
						<p className="text-foreground-muted truncate text-xs">{currentSong.ar.map((a) => a.name).join(", ")}</p>
					</div>
				</div>

				<div className="flex flex-1 flex-col items-center space-y-2">
					<MediaActions />
					<MediaProcess />
				</div>

				<div className="hidden flex-1 md:block" />
			</div>
		</div>
	);
};
