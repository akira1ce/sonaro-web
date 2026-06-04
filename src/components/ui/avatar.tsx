import { forwardRef, ImgHTMLAttributes, useState } from "react";
import { cn } from "@/utils/cn";

interface AvatarProps extends ImgHTMLAttributes<HTMLImageElement> {
	size?: "sm" | "md" | "lg" | "xl";
	fallback?: string;
}

export const Avatar = forwardRef<HTMLImageElement, AvatarProps>(
	({ className, size = "md", src, alt, fallback, ...props }, ref) => {
		const [error, setError] = useState(false);

		const sizes = {
			sm: "h-8 w-8 text-xs",
			md: "h-10 w-10 text-sm",
			lg: "h-12 w-12 text-base",
			xl: "h-16 w-16 text-lg",
		};

		if (error || !src) {
			return (
				<div
					className={cn(
						"bg-foreground-subtle/50 inline-flex items-center justify-center rounded-full font-medium",
						sizes[size],
						className
					)}
				>
					{fallback || alt?.charAt(0).toUpperCase() || "?"}
				</div>
			);
		}

		return (
			<img
				ref={ref}
				src={src}
				alt={alt}
				className={cn("rounded-full object-cover", sizes[size], className)}
				onError={() => setError(true)}
				{...props}
			/>
		);
	}
);

Avatar.displayName = "Avatar";
