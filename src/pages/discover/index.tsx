import { useSize } from "ahooks";
import { Disc3, Heart, Music, Sparkles } from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router";
import { Card } from "@/components/ui/card";
import { cn } from "@/utils/cn";
import { SonaroMascot } from "./sonaro-mascot";

interface FeatureCard {
	icon: typeof Music;
	title: string;
	subtitle: string;
	tint: string;
	to: string;
}

const FEATURES: FeatureCard[] = [
	{
		icon: Sparkles,
		title: "Recommendations",
		subtitle: "Daily picks tuned to your taste",
		tint: "from-purple-500/30 to-fuchsia-500/10",
		to: "/recommendations",
	},
	{
		icon: Heart,
		title: "Liked Songs",
		subtitle: "Everything you've fallen for",
		tint: "from-rose-500/30 to-orange-500/10",
		to: "/liked-songs",
	},
	{
		icon: Disc3,
		title: "Your Library",
		subtitle: "Playlists, albums, artists",
		tint: "from-sky-500/30 to-cyan-500/10",
		to: "/recommendations",
	},
];

const TITLE_LETTERS = "SONARO".split("");

const PIXEL_LETTERS: Record<string, number[][]> = {
	S: [
		[0, 1, 1, 1, 1],
		[1, 1, 0, 0, 0],
		[0, 1, 1, 1, 0],
		[0, 0, 0, 1, 1],
		[1, 1, 1, 1, 0],
	],
	O: [
		[0, 1, 1, 1, 0],
		[1, 1, 0, 1, 1],
		[1, 1, 0, 1, 1],
		[1, 1, 0, 1, 1],
		[0, 1, 1, 1, 0],
	],
	N: [
		[1, 1, 0, 0, 1, 1],
		[1, 1, 1, 0, 1, 1],
		[1, 1, 1, 1, 1, 1],
		[1, 1, 0, 1, 1, 1],
		[1, 1, 0, 0, 1, 1],
	],
	A: [
		[0, 1, 1, 1, 0],
		[1, 1, 0, 1, 1],
		[1, 1, 1, 1, 1],
		[1, 1, 0, 1, 1],
		[1, 1, 0, 1, 1],
	],
	R: [
		[1, 1, 1, 1, 0],
		[1, 1, 0, 1, 1],
		[1, 1, 1, 1, 0],
		[1, 1, 1, 0, 0],
		[1, 1, 0, 1, 1],
	],
};

const PixelLetter = ({
	letter,
	size = 10,
	color = "currentColor",
}: {
	letter: string;
	size?: number;
	color?: string;
}) => {
	const grid = PIXEL_LETTERS[letter];
	if (!grid) return null;
	const cols = grid[0].length;
	const rows = grid.length;
	return (
		<svg
			width={cols * size}
			height={rows * size}
			viewBox={`0 0 ${cols} ${rows}`}
			shapeRendering="crispEdges"
			style={{ imageRendering: "pixelated" }}
		>
			{grid.map((row, y) =>
				row.map((cell, x) => (cell ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={color} /> : null))
			)}
		</svg>
	);
};

const Discover = () => {
	const navigate = useNavigate();
	const groundRef = useRef<HTMLDivElement>(null);
	const size = useSize(groundRef);

	return (
		<div className="relative flex min-h-full flex-col">
			<div className="px-8 pt-12 pb-8">
				<div className="mx-auto max-w-5xl">
					<div className="text-foreground-muted mb-2 flex items-center gap-2 text-xs tracking-[0.3em] uppercase">
						<span className="bg-foreground-muted inline-block h-1.5 w-1.5" />
						Welcome to
					</div>

					<div className="flex flex-wrap items-end gap-2">
						{TITLE_LETTERS.map((letter, i) => (
							<div
								key={i}
								className="transition-transform duration-200 hover:-translate-y-1"
								style={{ animation: `float 3s ease-in-out ${i * 0.1}s infinite` }}
							>
								<PixelLetter letter={letter} size={14} />
							</div>
						))}
					</div>

					<p className="text-foreground-muted mt-6 max-w-xl text-base leading-relaxed">
						Press play, dive in, and let the little fellow show you around. Click them — they like that.
					</p>
				</div>
			</div>

			<div className="px-8 pb-8">
				<div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{FEATURES.map((feat) => {
						const Icon = feat.icon;
						return (
							<Card
								key={feat.title}
								hover
								onClick={() => navigate(feat.to)}
								className={cn("group border-border relative border bg-linear-to-br p-0", feat.tint)}
							>
								<div className="flex flex-col gap-4 p-5">
									<div className="border-foreground bg-background/60 flex h-10 w-10 items-center justify-center border-2 transition-transform group-hover:rotate-[-4deg]">
										<Icon className="h-5 w-5" />
									</div>
									<div>
										<div className="text-lg font-bold tracking-tight">{feat.title}</div>
										<div className="text-foreground-muted mt-1 text-sm">{feat.subtitle}</div>
									</div>
									<div className="text-foreground-muted flex items-center gap-1 text-xs tracking-widest uppercase">
										<span>Enter</span>
										<span className="transition-transform group-hover:translate-x-1">→</span>
									</div>
								</div>
							</Card>
						);
					})}
				</div>
			</div>

			<div className="text-foreground-subtle mx-auto mt-4 mb-8 max-w-5xl px-8 text-xs tracking-widest uppercase">
				<span className="inline-flex items-center gap-2">
					<Music className="h-3 w-3" />
					Tip: click the mascot to make them happy
				</span>
			</div>

			<div ref={groundRef} className="relative mt-auto h-44 w-full overflow-hidden">
				<div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent via-purple-500/5 to-purple-500/10" />

				<div
					className="absolute inset-x-0 bottom-0 h-16"
					style={{
						backgroundImage:
							"linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
						backgroundSize: "16px 16px",
						maskImage: "linear-gradient(to top, black 30%, transparent 100%)",
						WebkitMaskImage: "linear-gradient(to top, black 30%, transparent 100%)",
					}}
				/>

				<div className="bg-foreground/20 absolute inset-x-0 bottom-0 h-1" />

				{size?.width ? <SonaroMascot bounds={{ width: size.width, height: size.height ?? 176 }} /> : null}
			</div>

			<style>{`
				@keyframes float {
					0%, 100% { transform: translateY(0); }
					50% { transform: translateY(-4px); }
				}
			`}</style>
		</div>
	);
};

export default Discover;
