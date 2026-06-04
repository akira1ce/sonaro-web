import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
	hover?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, hover = false, children, ...props }, ref) => {
	return (
		<div
			ref={ref}
			className={cn(
				"overflow-hidden rounded p-4 shadow-sm",
				hover && "cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-md",
				className
			)}
			{...props}
		>
			{children}
		</div>
	);
});

Card.displayName = "Card";
