import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { apiGetLoginStatus } from "@/pages/login/service";
import { apiGetLikeList } from "@/services/netease-api";
import { userActions } from "@/stores/use-user";
import { clearPersistedMusicUCookie } from "@/utils/cookie-persist";
import Loading from "./loading";

export const AuthGuard = () => {
	const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

	useEffect(() => {
		checkAuth();
	}, []);

	const checkAuth = async () => {
		try {
			const statusRes = await apiGetLoginStatus();

			const profile = statusRes.data?.profile;

			if (!profile) throw new Error("No profile in response, clearing auth");

			const { ids = [] } = await apiGetLikeList(profile.userId);

			userActions.setLikedSongIds(ids);
			userActions.setProfile({
				userId: profile.userId,
				nickname: profile.nickname,
				avatarUrl: profile.avatarUrl,
				signature: profile.signature,
				backgroundUrl: profile.backgroundUrl,
			});

			setIsAuthenticated(true);
		} catch (error) {
			console.error("Auth check failed:", error);
			clearPersistedMusicUCookie();
			setIsAuthenticated(false);
		}
	};

	if (isAuthenticated === null) {
		return <Loading />;
	}

	if (!isAuthenticated) {
		return <Navigate to="/login" replace />;
	}

	return <Outlet />;
};
