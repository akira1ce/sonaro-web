import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			"@": resolve(__dirname, "src"),
		},
	},
	server: {
		port: 5173,
		open: true,
		proxy: {
			"/api": {
				target: "xxx",
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api/, ""),
				configure: (proxy, _options) => {
					proxy.on("proxyReq", (proxyReq, req, _res) => {
						// 从 localStorage 获取 cookie 并添加到请求头
						const cookie = req.headers.cookie;
						if (cookie) {
							proxyReq.setHeader("Cookie", cookie);
						}
					});
				},
			},
		},
	},
});
