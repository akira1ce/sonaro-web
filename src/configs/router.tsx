import { createBrowserRouter, Navigate } from "react-router";
import { AuthGuard } from "@/components/auth-guard";
import MainLayout from "@/layouts/main-layout";
import ErrorBoundary from "@/pages/error-boundary";
import Forbidden from "@/pages/forbidden";
import Login from "@/pages/login";
import NotFound from "@/pages/not-found";
import Discover from "@/pages/discover";
import LikedSongs from "@/pages/liked-songs";
import PlaylistDetail from "@/pages/playlist-detail";
import Recommendations from "@/pages/recommendations";

export const router = createBrowserRouter([
	{ path: "/login", element: <Login /> },
	{
		path: "/",
		element: <AuthGuard />,
		errorElement: <ErrorBoundary />,
		children: [
			{
				element: <MainLayout />,
				children: [
					{ index: true, element: <Navigate to="/discover" replace /> },
					{ path: "discover", element: <Discover /> },
					{ path: "liked-songs", element: <LikedSongs /> },
					{ path: "recommendations", element: <Recommendations /> },
					{ path: "playlist/:id", element: <PlaylistDetail /> },
				],
			},
		],
	},
	{ path: "/403", element: <Forbidden /> },
	{ path: "*", element: <NotFound /> },
]);
