import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { apiGetLoginStatus } from "@/pages/login/service";
import { apiGetLikeList } from "@/services/netease-api";
import { userActions } from "@/stores/use-user";
import Loading from "./loading";

export const AuthGuard = () => {
	const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

	useEffect(() => {
		checkAuth();
	}, []);

	const checkAuth = async () => {
		const loggedIn = localStorage.getItem("netease_logged_in");
		if (!loggedIn) {
			setIsAuthenticated(false);
			return;
		}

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
			localStorage.removeItem("netease_logged_in");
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
