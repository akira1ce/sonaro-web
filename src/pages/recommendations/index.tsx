import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import CachedImage from "@/components/cached-image";
import SongCard from "@/components/song-card";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { playerActions } from "@/stores/use-player";
import type { Song, SongItem } from "@/types/music";
import { formatPlayCount, getRecommendedPlaylists, getRecommendedSongs } from "./controller";
import type { RecommendPlaylistItem } from "./type";

const Recommendations = () => {
	const [playlists, setPlaylists] = useState<RecommendPlaylistItem[]>([]);
	const [songs, setSongs] = useState<SongItem[]>([]);
	const [loading, setLoading] = useState(true);

	const navigate = useNavigate();

	useEffect(() => {
		loadRecommendations();
	}, []);

	const loadRecommendations = async () => {
		try {
			setLoading(true);
			const [playlistsData, songsData] = await Promise.all([getRecommendedPlaylists(), getRecommendedSongs()]);
			setPlaylists(playlistsData);
			setSongs(songsData);
		} catch (error) {
			console.error("Failed to load recommendations:", error);
		} finally {
			setLoading(false);
		}
	};

	const handlePlaySong = (song: SongItem) => {
		// 转换为播放器需要的格式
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
	};

	if (loading) {
		return (
			<div className="p-8">
				<Skeleton className="mb-6 h-10 w-64" />
				<div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
					{Array.from({ length: 10 }).map((_, i) => (
						<Skeleton key={i} className="h-48" />
					))}
				</div>
			</div>
		);
	}

	return (
		<div className="p-8">
			<section className="mb-12">
				<h2 className="mb-4 text-2xl font-bold">Recommended Playlists</h2>
				<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
					{playlists.map((playlist) => (
						<Card key={playlist.id} hover className="relative p-0" onClick={() => navigate(`/playlist/${playlist.id}`)}>
							<div className="relative">
								<CachedImage src={playlist.cover} alt={playlist.name} className="w-full rounded-t-lg object-cover" />
								<div className="absolute top-2 right-2 rounded bg-black/60 px-2 py-1 text-xs text-white">
									{formatPlayCount(playlist.playCount)}
								</div>
							</div>
						</Card>
					))}
				</div>
			</section>

			<section>
				<h2 className="mb-4 text-2xl font-bold">Daily Recommended Songs</h2>
				<div className="space-y-1 pb-24">
					{songs.map((song, index) => (
						<SongCard key={song.id} index={index} song={song} onPlay={handlePlaySong} />
					))}
				</div>
			</section>
		</div>
	);
};

export default Recommendations;
