import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

type Frame = number[][];

const PALETTE: Record<number, string> = {
	1: "#2a1a4d",
	2: "#a78bff",
	3: "#7a5fdb",
	4: "#ffffff",
	5: "#1a0f33",
	6: "#ff97c5",
	7: "#ffd54a",
	8: "#ff5c8a",
};

const FRAME_IDLE: Frame = [
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
	[0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0],
	[0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0],
	[0, 1, 2, 4, 4, 2, 2, 2, 2, 4, 4, 2, 1, 0],
	[0, 1, 2, 4, 5, 2, 2, 2, 2, 5, 4, 2, 1, 0],
	[0, 1, 2, 2, 6, 2, 2, 2, 2, 6, 2, 2, 1, 0],
	[0, 1, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 1, 0],
	[0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0],
	[0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
	[0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0],
];

const FRAME_WALK_A: Frame = [
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
	[0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0],
	[0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0],
	[0, 1, 2, 4, 4, 2, 2, 2, 2, 4, 4, 2, 1, 0],
	[0, 1, 2, 4, 5, 2, 2, 2, 2, 5, 4, 2, 1, 0],
	[0, 1, 2, 2, 6, 2, 2, 2, 2, 6, 2, 2, 1, 0],
	[0, 1, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 1, 0],
	[0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0],
	[0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
	[0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0],
];

const FRAME_WALK_B: Frame = [
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
	[0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0],
	[0, 0, 1, 2, 4, 4, 2, 2, 4, 4, 2, 1, 0, 0],
	[0, 0, 1, 2, 4, 5, 2, 2, 5, 4, 2, 1, 0, 0],
	[0, 0, 1, 2, 2, 6, 2, 2, 6, 2, 2, 1, 0, 0],
	[0, 0, 1, 2, 2, 2, 1, 1, 2, 2, 2, 1, 0, 0],
	[0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0],
	[0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
	[0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0],
];

const FRAME_HAPPY: Frame = [
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 0, 0, 7, 7, 0, 0, 0, 0, 0, 0],
	[0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
	[0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0],
	[0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0],
	[0, 1, 2, 2, 1, 2, 2, 2, 2, 1, 2, 2, 1, 0],
	[0, 1, 2, 1, 2, 2, 2, 2, 2, 2, 1, 2, 1, 0],
	[0, 1, 2, 2, 6, 2, 2, 2, 2, 6, 2, 2, 1, 0],
	[0, 1, 2, 2, 1, 2, 2, 2, 2, 1, 2, 2, 1, 0],
	[0, 0, 1, 2, 2, 1, 1, 1, 1, 2, 2, 1, 0, 0],
	[0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
	[0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0],
];

const HEART_FRAME: Frame = [
	[0, 8, 8, 0, 8, 8, 0],
	[8, 8, 8, 8, 8, 8, 8],
	[0, 8, 8, 8, 8, 8, 0],
	[0, 0, 8, 8, 8, 0, 0],
	[0, 0, 0, 8, 0, 0, 0],
];

const NOTE_FRAME: Frame = [
	[0, 0, 7, 7, 0, 0],
	[0, 7, 7, 7, 7, 0],
	[7, 7, 0, 0, 7, 7],
	[7, 7, 0, 0, 7, 7],
	[0, 7, 7, 0, 0, 0],
];

const SPARKLE_FRAME: Frame = [
	[0, 0, 7, 0, 0],
	[0, 7, 7, 7, 0],
	[7, 7, 7, 7, 7],
	[0, 7, 7, 7, 0],
	[0, 0, 7, 0, 0],
];

interface PixelSpriteProps {
	frame: Frame;
	scale?: number;
	flipX?: boolean;
	className?: string;
}

const PixelSprite = ({ frame, scale = 6, flipX = false, className }: PixelSpriteProps) => {
	const cols = frame[0].length;
	const rows = frame.length;
	return (
		<svg
			width={cols * scale}
			height={rows * scale}
			viewBox={`0 0 ${cols} ${rows}`}
			shapeRendering="crispEdges"
			className={className}
			style={{ imageRendering: "pixelated", transform: flipX ? "scaleX(-1)" : undefined }}
		>
			{frame.map((row, y) =>
				row.map((cell, x) =>
					cell ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={PALETTE[cell]} /> : null
				)
			)}
		</svg>
	);
};

type Mood = "walk" | "idle" | "happy";

interface Bubble {
	id: number;
	x: number;
	type: "heart" | "note" | "sparkle";
}

interface SonaroMascotProps {
	bounds: { width: number; height: number };
}

const SPRITE_COLS = 14;
const SPRITE_SCALE = 5;
const SPRITE_WIDTH = SPRITE_COLS * SPRITE_SCALE;
const WALK_SPEED = 0.6;
const ANIM_INTERVAL = 180;

export const SonaroMascot = ({ bounds }: SonaroMascotProps) => {
	const [x, setX] = useState(60);
	const [direction, setDirection] = useState<1 | -1>(1);
	const [mood, setMood] = useState<Mood>("walk");
	const [animFrame, setAnimFrame] = useState(0);
	const [bubbles, setBubbles] = useState<Bubble[]>([]);
	const bubbleId = useRef(0);
	const moodTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		const id = setInterval(() => setAnimFrame((f) => (f + 1) % 2), ANIM_INTERVAL);
		return () => clearInterval(id);
	}, []);

	useEffect(() => {
		if (mood !== "walk") return;
		let raf = 0;
		const tick = () => {
			setX((prev) => {
				let next = prev + direction * WALK_SPEED;
				const max = bounds.width - SPRITE_WIDTH - 8;
				if (next >= max) {
					next = max;
					setDirection(-1);
				} else if (next <= 8) {
					next = 8;
					setDirection(1);
				}
				return next;
			});
			raf = requestAnimationFrame(tick);
		};
		raf = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(raf);
	}, [mood, direction, bounds.width]);

	useEffect(() => {
		const scheduleIdle = () => {
			const wait = 4000 + Math.random() * 5000;
			idleTimer.current = setTimeout(() => {
				if (mood === "walk") {
					setMood("idle");
					spawnBubble("note");
					setTimeout(() => setMood("walk"), 1400);
				}
				scheduleIdle();
			}, wait);
		};
		scheduleIdle();
		return () => {
			if (idleTimer.current) clearTimeout(idleTimer.current);
		};
	}, [mood]);

	const spawnBubble = useCallback((type: Bubble["type"]) => {
		const id = bubbleId.current++;
		const offset = Math.random() * 30 - 15;
		setBubbles((b) => [...b, { id, x: offset, type }]);
		setTimeout(() => setBubbles((b) => b.filter((bb) => bb.id !== id)), 1200);
	}, []);

	const handleClick = useCallback(() => {
		if (moodTimer.current) clearTimeout(moodTimer.current);
		setMood("happy");
		spawnBubble("heart");
		moodTimer.current = setTimeout(() => setMood("walk"), 1100);
	}, []);

	const handlePointerEnter = useCallback(() => {
		if (mood === "walk") setMood("idle");
	}, [mood]);

	const handlePointerLeave = useCallback(() => {
		if (mood === "idle") setMood("walk");
	}, [mood]);

	const getCurrentFrame = (): Frame => {
		if (mood === "happy") return FRAME_HAPPY;
		if (mood === "idle") return FRAME_IDLE;
		return animFrame === 0 ? FRAME_WALK_A : FRAME_WALK_B;
	};

	const getBubbleFrame = (type: Bubble["type"]): Frame => {
		if (type === "heart") return HEART_FRAME;
		if (type === "sparkle") return SPARKLE_FRAME;
		return NOTE_FRAME;
	};

	return (
		<div
			role="button"
			tabIndex={0}
			aria-label="Sonaro mascot"
			onClick={handleClick}
			onKeyDown={(e) => e.key === "Enter" && handleClick()}
			onPointerEnter={handlePointerEnter}
			onPointerLeave={handlePointerLeave}
			className="absolute bottom-0 z-30 cursor-pointer select-none"
			style={{ transform: `translateX(${x}px)`, transition: mood === "happy" ? "transform 0.2s" : "none" }}
		>
			<motion.div
				animate={mood === "happy" ? { y: [0, -18, 0] } : { y: 0 }}
				transition={mood === "happy" ? { duration: 0.5, times: [0, 0.5, 1] } : { duration: 0 }}
				className="relative"
			>
				<AnimatePresence>
					{bubbles.map((b) => (
						<motion.div
							key={b.id}
							initial={{ opacity: 0, y: 0, scale: 0.6 }}
							animate={{ opacity: 1, y: -28, scale: 1 }}
							exit={{ opacity: 0, y: -44, scale: 0.8 }}
							transition={{ duration: 1.2, ease: "easeOut" }}
							className="absolute"
							style={{ left: SPRITE_WIDTH / 2 - 18 + b.x, top: -10 }}
						>
							<PixelSprite frame={getBubbleFrame(b.type)} scale={4} />
						</motion.div>
					))}
				</AnimatePresence>
				<PixelSprite frame={getCurrentFrame()} scale={SPRITE_SCALE} flipX={direction === -1} />
			</motion.div>
		</div>
	);
};
