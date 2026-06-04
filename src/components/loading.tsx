import { Loader } from "lucide-react";

const Loading = () => {
	return (
		<div className="absolute top-0 left-0 z-10 flex h-screen w-screen">
			<Loader className="text-foreground-muted m-auto animate-spin" />
		</div>
	);
};

export default Loading;
