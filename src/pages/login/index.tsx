import { Loader2, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { persistMusicUCookie } from "@/utils/cookie-persist";
import { apiCheckLoginQR, apiCreateLoginQR, apiGetLoginQRKey } from "./service";

const Login = () => {
	const [qrKey, setQrKey] = useState("");
	const [qrImg, setQrImg] = useState("");
	const [status, setStatus] = useState<"loading" | "waiting" | "scanned" | "expired" | "error">("loading");
	const [errorMsg, setErrorMsg] = useState("");
	const navigate = useNavigate();

	const generateQR = async () => {
		try {
			setStatus("loading");
			setErrorMsg("");

			const keyRes = await apiGetLoginQRKey();
			if (keyRes.code !== 200 || !keyRes.data?.unikey) {
				throw new Error("Failed to generate QR key");
			}

			const key = keyRes.data.unikey;
			setQrKey(key);

			const qrRes = await apiCreateLoginQR(key);
			if (qrRes.code !== 200 || !qrRes.data?.qrimg) {
				throw new Error("Failed to generate QR code");
			}

			setQrImg(qrRes.data.qrimg);
			setStatus("waiting");
		} catch (error) {
			console.error("QR generation error:", error);
			setStatus("error");
			setErrorMsg("Failed to generate QR code. Please try again.");
		}
	};

	const checkQRStatus = async () => {
		if (!qrKey || (status !== "waiting" && status !== "scanned")) return;

		try {
			const res = await apiCheckLoginQR(qrKey);
			console.log("QR check response:", res);

			if (res.code === 800) {
				setStatus("expired");
			} else if (res.code === 801) {
				setStatus("waiting");
			} else if (res.code === 802) {
				setStatus("scanned");
			} else if (res.code === 803) {
				console.log("Login success! Response:", res);
				// 803 状态下 cookie 会自动通过 Set-Cookie 设置
				// 持久化 MUSIC_U cookie，Electron 重启后恢复登录状态
				setTimeout(() => {
					persistMusicUCookie();
				}, 300);
				// 等待一下让 cookie 设置完成
				setTimeout(() => {
					navigate("/");
				}, 500);
			}
		} catch (error) {
			console.error("QR check error:", error);
		}
	};

	useEffect(() => {
		generateQR();
	}, []);

	useEffect(() => {
		if (status === "waiting" || status === "scanned") {
			const interval = setInterval(checkQRStatus, 2000);
			return () => clearInterval(interval);
		}
	}, [status, qrKey]);

	const statusMessages = {
		loading: "Generating QR code...",
		waiting: "Scan with NetEase Cloud Music app",
		scanned: "Scanned! Please confirm on your phone",
		expired: "QR code expired",
		error: errorMsg,
	};

	return (
		<div className="bg-background flex h-screen w-screen flex-col items-center justify-center">
			<div className="bg-background w-full max-w-md space-y-8 rounded-2xl p-8 shadow-lg">
				<div className="text-center">
					<h1 className="text-3xl font-bold">Sonaro</h1>
					<p className="text-foreground-muted mt-2 text-sm">NetEase Cloud Music Player</p>
				</div>

				<div className="flex flex-col items-center space-y-4">
					<div className="relative flex h-64 w-64 items-center justify-center rounded-lg">
						{status === "loading" && (
							<div className="flex flex-col items-center space-y-2">
								<Loader2 className="text-foreground-muted h-8 w-8 animate-spin" />
								<p className="text-foreground-muted text-sm">Loading...</p>
							</div>
						)}

						{status === "error" && (
							<div className="flex flex-col items-center space-y-4 p-4 text-center">
								<p className="text-sm text-red-600 dark:text-red-400">{errorMsg}</p>
								<button
									onClick={generateQR}
									className="bg-foreground-subtle/20 flex items-center space-x-2 rounded-lg px-4 py-2 text-white"
								>
									<RefreshCw className="h-4 w-4" />
									<span>Retry</span>
								</button>
							</div>
						)}

						{status === "expired" && (
							<div className="flex flex-col items-center space-y-4 p-4 text-center">
								<p className="text-foreground-muted text-sm">QR code expired</p>
								<button
									onClick={generateQR}
									className="bg-foreground-subtle/20 flex items-center space-x-2 rounded-lg px-4 py-2 text-white"
								>
									<RefreshCw className="h-4 w-4" />
									<span>Refresh</span>
								</button>
							</div>
						)}

						{(status === "waiting" || status === "scanned") && qrImg && (
							<img src={qrImg} alt="QR Code" className="h-full w-full object-contain p-4" />
						)}
					</div>

					<div className="text-center">
						<p className="text-sm font-medium">{statusMessages[status]}</p>
						{status === "waiting" && (
							<p className="text-foreground-muted mt-1 text-xs">Open NetEase Cloud Music app and scan the QR code</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Login;
