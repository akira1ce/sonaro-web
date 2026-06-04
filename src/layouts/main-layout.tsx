import { Outlet } from "react-router";
import { FullPlayer } from "@/components/full-player";
import { MiniPlayer } from "@/components/mini-player";
import { Sidebar } from "@/components/sidebar";

const MainLayout = () => {
	return (
		<div className="flex h-screen overflow-hidden">
			<Sidebar />
			<div className="relative flex-1 overflow-hidden">
				<main className="h-full overflow-y-auto">
					<Outlet />
				</main>
				<MiniPlayer />
			</div>
			<FullPlayer />
		</div>
	);
};

export default MainLayout;
