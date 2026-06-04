import { AudioLines, Heart, Home, Moon, Sparkles, Sun } from "lucide-react";
import { NavLink } from "react-router";
import { themeActions, useTheme } from "@/stores/use-theme";
import { useUser } from "@/stores/use-user";
import { cn } from "@/utils/cn";
import { Avatar } from "./ui/avatar";
import { IconButton } from "./ui/icon-button";

export const Sidebar = () => {
	const mode = useTheme.use.mode();
	const profile = useUser((s) => s.profile);

	const navItems = [
		{ path: "/discover", icon: Home, label: "Discover" },
		{ path: "/liked-songs", icon: Heart, label: "Liked Songs" },
		{ path: "/recommendations", icon: Sparkles, label: "Recommendations" },
	];

	return (
		<aside className="border-border/60 hidden w-64 flex-col border-r md:flex">
			<div className="flex items-center gap-2.5 p-6">
				<div className="bg-foreground text-background flex size-9 items-center justify-center rounded-xl">
					<AudioLines className="size-5" strokeWidth={2.5} />
				</div>
				<h1 className="text-xl font-bold tracking-tight">Sonaro</h1>
			</div>

			<nav className="flex-1 px-3">
				<p className="text-foreground-muted px-3 pb-2 text-[11px] font-semibold tracking-wider uppercase">Menu</p>
				<div className="space-y-1">
					{navItems.map((item) => (
						<NavLink
							key={item.path}
							to={item.path}
							className={({ isActive }) =>
								cn(
									"flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
									isActive
										? "bg-foreground text-background"
										: "text-foreground-muted hover:bg-foreground-subtle/15 hover:text-foreground"
								)
							}
						>
							<item.icon className="size-[18px]" />
							<span>{item.label}</span>
						</NavLink>
					))}
				</div>
			</nav>

			<div className="p-3">
				<div className="border-border/60 bg-background-subtle/50 flex items-center gap-3 rounded-xl border p-2.5">
					<Avatar src={profile?.avatarUrl} alt={profile?.nickname} fallback={profile?.nickname?.charAt(0)} size="sm" />
					<div className="min-w-0 flex-1">
						<p className="truncate text-sm font-medium">{profile?.nickname || "Guest"}</p>
						<p className="text-foreground-muted truncate text-xs">
							{profile?.nickname ? "Signed in" : "Not signed in"}
						</p>
					</div>
					<IconButton onClick={themeActions.toggleTheme} size="sm" title="Toggle theme">
						{mode === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
					</IconButton>
				</div>
			</div>
		</aside>
	);
};
