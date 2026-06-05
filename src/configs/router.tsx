import { createBrowserRouter, Navigate } from "react-router";
import { AuthGuard } from "@/components/auth-guard";
import MainLayout from "@/layouts/main-layout";
import Discover from "@/pages/discover";
import ErrorBoundary from "@/pages/error-boundary";
import Forbidden from "@/pages/forbidden";
import Login from "@/pages/login";
import NotFound from "@/pages/not-found";
import Playlist from "@/pages/playlist";
import Recommendations from "@/pages/recommendations";
import UserPlaylists from "@/pages/user-playlists";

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
					{ path: "recommendations", element: <Recommendations /> },
					{ path: "user-playlists", element: <UserPlaylists /> },
					{ path: "playlist/:id", element: <Playlist /> },
				],
			},
		],
	},
	{ path: "/403", element: <Forbidden /> },
	{ path: "*", element: <NotFound /> },
]);
