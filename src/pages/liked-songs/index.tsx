import { useMemoizedFn } from "ahooks";
import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import SongCard from "@/components/song-card";
import { Skeleton } from "@/components/ui/skeleton";
import { playerActions } from "@/stores/use-player";
import { useUser } from "@/stores/use-user";
import type { Song } from "@/types/music";
import { getLikedSongs } from "./controller";
import type { LikedSongItem } from "./type";

const LikedSongs = () => {
	const [songs, setSongs] = useState<LikedSongItem[]>([]);
	const [loading, setLoading] = useState(true);
	const profile = useUser((s) => s.profile);

	useEffect(() => {
		if (profile) {
			loadLikedSongs();
		}
	}, [profile]);

	const loadLikedSongs = async () => {
		if (!profile) return;

		try {
			setLoading(true);
			const likedSongs = await getLikedSongs(profile.userId);
			setSongs(likedSongs);
		} catch (error) {
			console.error("Failed to load liked songs:", error);
		} finally {
			setLoading(false);
		}
	};

	const handlePlay = useMemoizedFn((song: LikedSongItem) => {
		const playerSong: Song = {
			id: song.id,
			name: song.name,
			ar: song.artists.split(", ").map((name, idx) => ({ id: idx, name })),
			al: {
				id: 0,
				name: song.album,
				picUrl: song.albumCover,
			},
			dt: song.duration,
		};

		const playerQueue: Song[] = songs.map((s) => ({
			id: s.id,
			name: s.name,
			ar: s.artists.split(", ").map((name, idx) => ({ id: idx, name })),
			al: {
				id: 0,
				name: s.album,
				picUrl: s.albumCover,
			},
			dt: s.duration,
		}));

		playerActions.playSong(playerSong, playerQueue);
	});

	if (loading) {
		return (
			<div className="p-8">
				<Skeleton className="mb-6 h-10 w-64" />
				<div className="space-y-2">
					{Array.from({ length: 11 }).map((_, i) => (
						<Skeleton key={i} className="h-16 w-full" />
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="flex h-full flex-col p-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold">Liked Songs</h1>
				<p className="text-foreground-muted text mt-2">{songs.length} songs</p>
			</div>

			{songs.length === 0 ? (
				<div className="text-foreground-subtle flex flex-col items-center justify-center py-20">
					<Heart className="mb-4 h-16 w-16" />
					<p>No liked songs yet</p>
				</div>
			) : (
				<div className="flex-1 pb-24">
					{Array.from({ length: songs.length }).map((_, i) => (
						<SongCard key={i} index={i} song={songs[i]} onPlay={handlePlay} />
					))}
				</div>
			)}
		</div>
	);
};

export default LikedSongs;
