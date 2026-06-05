import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import CachedImage from "@/components/cached-image";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/stores/use-user";
import { formatPlayCount, getUserPlaylists } from "./controller";
import type { UserPlaylistItem } from "./type";

const UserPlaylists = () => {
	const [playlists, setPlaylists] = useState<UserPlaylistItem[]>([]);
	const [loading, setLoading] = useState(true);

	const profile = useUser.use.profile();
	const navigate = useNavigate();

	useEffect(() => {
		if (profile) {
			loadPlaylists();
		}
	}, [profile]);

	const loadPlaylists = async () => {
		if (!profile) return;
		try {
			setLoading(true);
			const data = await getUserPlaylists(profile.userId);
			setPlaylists(data);
		} catch (error) {
			console.error("Failed to load user playlists:", error);
		} finally {
			setLoading(false);
		}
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
			<h2 className="mb-6 text-2xl font-bold">Collected Playlists</h2>

			{playlists.length === 0 ? (
				<div className="flex flex-col items-center justify-center py-20 text-gray-500">
					<p className="text-lg">No collected playlists</p>
					<p className="mt-2 text-sm">Playlists you bookmark will appear here</p>
				</div>
			) : (
				<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
					{playlists.map((playlist) => (
						<Card
							key={playlist.id}
							hover
							className="relative cursor-pointer overflow-hidden p-0"
							onClick={() => navigate(`/playlist/${playlist.id}`)}
						>
							<div className="relative aspect-square">
								<CachedImage src={playlist.cover} alt={playlist.name} className="h-full w-full object-cover" />
								<div className="absolute top-2 right-2 rounded bg-black/60 px-2 py-1 text-xs text-white">
									{formatPlayCount(playlist.playCount)}
								</div>
							</div>
							<div className="p-3">
								<p className="line-clamp-2 truncate text-sm font-medium">{playlist.name}</p>
								<p className="text-foreground-muted mt-1 text-xs">
									{playlist.trackCount} tracks
									{playlist.creator ? ` · by ${playlist.creator}` : ""}
								</p>
							</div>
						</Card>
					))}
				</div>
			)}
		</div>
	);
};

export default UserPlaylists;
