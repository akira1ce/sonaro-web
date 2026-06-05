import { useMemoizedFn } from "ahooks";
import { ArrowLeft, Play } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import CachedImage from "@/components/cached-image";
import SongCard from "@/components/song-card";
import { IconButton } from "@/components/ui/icon-button";
import { Skeleton } from "@/components/ui/skeleton";
import { playerActions } from "@/stores/use-player";
import type { Song as PlayerSong, SongItem } from "@/types/music";
import { formatPlayCount, getPlaylistTracks } from "./controller";
import type { PlaylistLocationState, Song } from "./type";

const toPlayerSong = (song: Song): PlayerSong => ({
	id: song.id,
	name: song.name,
	ar: song.ar,
	al: { id: song.al.id, name: song.al.name, picUrl: song.al.picUrl },
	dt: song.dt,
});

const toSongItem = (song: Song): SongItem => ({
	id: song.id,
	name: song.name,
	artists: song.ar.map((a) => a.name).join(", "),
	album: song.al.name,
	albumCover: song.al.picUrl,
	duration: song.dt,
});

const PlaylistDetail = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const { state } = useLocation();
	const meta = (state ?? {}) as PlaylistLocationState;

	const [tracks, setTracks] = useState<Song[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!id) return;
		let cancelled = false;
		setLoading(true);
		getPlaylistTracks(Number(id))
			.then((res) => {
				if (!cancelled) setTracks(res);
			})
			.catch((err) => {
				console.error("Failed to load playlist tracks:", err);
				if (!cancelled) setTracks([]);
			})
			.finally(() => {
				if (!cancelled) setLoading(false);
			});
		return () => {
			cancelled = true;
		};
	}, [id]);

	const songItems = useMemo(() => tracks.map(toSongItem), [tracks]);

	const handlePlay = useMemoizedFn((songItem: SongItem) => {
		const target = tracks.find((t) => t.id === songItem.id);
		if (!target) return;
		const queue = tracks.map(toPlayerSong);
		playerActions.playSong(toPlayerSong(target), queue);
	});

	const handlePlayAll = useMemoizedFn(() => {
		if (tracks.length === 0) return;
		const queue = tracks.map(toPlayerSong);
		playerActions.playSong(queue[0], queue);
	});

	if (loading) {
		return (
			<div className="p-8">
				<Skeleton className="mb-6 h-10 w-32" />
				<div className="mb-8 flex gap-6">
					<Skeleton className="h-48 w-48 rounded-lg" />
					<div className="flex-1 space-y-3 py-2">
						<Skeleton className="h-8 w-64" />
						<Skeleton className="h-4 w-32" />
					</div>
				</div>
				<div className="space-y-2">
					{Array.from({ length: 8 }).map((_, i) => (
						<Skeleton key={i} className="h-16 w-full" />
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="p-8 pb-24">
			<IconButton onClick={() => navigate(-1)} size="sm" className="mb-6" title="Back">
				<ArrowLeft className="h-4 w-4" />
			</IconButton>

			<div className="mb-8 flex items-end gap-6">
				{meta.cover && (
					<CachedImage
						src={meta.cover}
						alt={meta.name ?? "Playlist"}
						className="h-48 w-48 rounded-lg object-cover shadow-lg"
					/>
				)}
				<div className="flex-1">
					<h1 className="text-3xl font-bold">{meta.name ?? "Playlist"}</h1>
					<p className="text-foreground-muted mt-2 text-sm">
						{tracks.length} songs
						{meta.playCount ? ` · ${formatPlayCount(meta.playCount)} plays` : ""}
					</p>
					<button
						type="button"
						onClick={handlePlayAll}
						disabled={tracks.length === 0}
						className="bg-foreground text-background mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2 text-sm font-medium transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
					>
						<Play className="h-4 w-4 fill-current" />
						Play
					</button>
				</div>
			</div>

			<div className="space-y-1">
				{songItems.map((song, index) => (
					<SongCard key={song.id} index={index} song={song} onPlay={handlePlay} />
				))}
			</div>
		</div>
	);
};

export default PlaylistDetail;
