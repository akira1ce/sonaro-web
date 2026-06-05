import { Play } from "lucide-react";
import { SongItem } from "@/types/music";
import CachedImage from "./cached-image";
import { IconButton } from "./ui/icon-button";

export interface SongCardProps {
	style?: React.CSSProperties;
	index: number;
	song: SongItem;
	onPlay: (song: SongItem) => void;
}

const formatDuration = (ms: number): string => {
	const seconds = Math.floor(ms / 1000);
	const mins = Math.floor(seconds / 60);
	const secs = seconds % 60;
	return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const SongCard = ({ index, song, onPlay, style }: SongCardProps) => {
	return (
		<div
			style={style}
			className="group hover:bg-foreground-subtle/20 flex items-center space-x-4 rounded-lg p-3 transition-colors"
			onDoubleClick={() => onPlay(song)}
		>
			<div className="flex w-12 items-center justify-center">
				<span className="text-sm group-hover:hidden">{index + 1}</span>
				<IconButton onClick={() => onPlay(song)} size="sm" className="hidden group-hover:inline-flex">
					<Play className="h-4 w-4" />
				</IconButton>
			</div>

			<CachedImage src={song.albumCover} alt={song.album} className="h-12 w-12 rounded object-cover" loading="lazy" />

			<div className="min-w-0 flex-1">
				<p className="truncate text-sm font-medium">{song.name}</p>
				<p className="text-foreground-muted truncate text-xs">{song.artists}</p>
			</div>

			<p className="text-foreground-muted hidden text-sm md:block">{song.album}</p>

			<div className="flex items-center space-x-2">
				<span className="text-foreground-muted w-12 text-right text-sm">{formatDuration(song.duration)}</span>
			</div>
		</div>
	);
};

export default SongCard;
