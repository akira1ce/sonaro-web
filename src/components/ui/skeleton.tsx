import { cn } from "@/utils/cn";

interface SkeletonProps {
	className?: string;
	variant?: "text" | "circular" | "rectangular";
}

export const Skeleton = ({ className, variant = "rectangular" }: SkeletonProps) => {
	const variants = {
		text: "h-4 w-full rounded",
		circular: "rounded-full",
		rectangular: "rounded-lg",
	};

	return <div className={cn("bg-foreground-subtle/20 animate-pulse", variants[variant], className)} />;
};
