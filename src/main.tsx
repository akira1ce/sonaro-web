import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./configs/i18n";
import "./tailwind.css";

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
