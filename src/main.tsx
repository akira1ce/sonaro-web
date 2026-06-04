import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./configs/i18n";
import { restoreMusicUCookie } from "@/utils/cookie-persist";
import "./tailwind.css";

// Electron 重启后恢复持久化的 MUSIC_U cookie，避免重新登录
restoreMusicUCookie();

const root = document.getElementById("root");

if (!root) {
	throw new Error("Root element not found");
}

const savedTheme = localStorage.getItem("theme-storage");
if (savedTheme) {
	try {
		const { state } = JSON.parse(savedTheme);
		if (state?.mode === "dark") {
			document.documentElement.classList.add("dark");
		}
	} catch (e) {
		console.error("Failed to parse theme storage:", e);
	}
}

ReactDOM.createRoot(root).render(<App />);
