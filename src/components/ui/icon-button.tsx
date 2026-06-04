import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/utils/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	size?: "sm" | "md" | "lg";
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
	({ className, size = "md", children, ...props }, ref) => {
		const sizes = {
			sm: "h-8 w-8",
			md: "h-10 w-10",
			lg: "h-12 w-12",
		};

		return (
			<button
				ref={ref}
				className={cn(
					"inline-flex cursor-pointer items-center justify-center rounded-full transition-colors outline-none",
					"hover:bg-foreground-subtle/20",
					"disabled:cursor-not-allowed disabled:opacity-50",
					sizes[size],
					className
				)}
				{...props}
			>
				{children}
			</button>
		);
	}
);

IconButton.displayName = "IconButton";
