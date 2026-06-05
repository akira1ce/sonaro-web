import { ImgHTMLAttributes, useEffect, useRef, useState } from "react";
import iconImageLoading from "@/assets/icon-imaloading.png";
import { fetchImage, getCachedImageUrl } from "@/utils/image-cache";

interface CachedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
	/** 缓存未命中或加载失败时的占位 src */
	fallback?: string;
}

/**
 * 带 Cache API 持久化的图片组件。
 * - 首次加载：直接从网络获取并缓存到 Cache Storage
 * - 后续加载：命中缓存则直接使用 blob URL，零网络请求
 * - 缓存上限 300 张，超出时自动淘汰最旧条目
 */
const CachedImage = ({ src, fallback = iconImageLoading, onLoad, onError, ...rest }: CachedImageProps) => {
	const [resolvedSrc, setResolvedSrc] = useState<string | undefined>(fallback);
	const mountedRef = useRef(true);

	useEffect(() => {
		if (!src) return;

		let blobUrl: string | null = null;

		const resolve = async () => {
			try {
				// 1. 先查 Cache Storage
				const cached = await getCachedImageUrl(src);
				if (cached) {
					blobUrl = cached;
					if (mountedRef.current) setResolvedSrc(cached);
					return;
				}

				// 2. 未命中 → fetch + 缓存
				const fetched = await fetchImage(src);
				blobUrl = fetched;
				if (mountedRef.current) setResolvedSrc(fetched);
			} catch {
				// 3. 彻底失败，保持原始 src 让浏览器兜底
				if (mountedRef.current) setResolvedSrc(src);
			}
		};

		resolve();

		return () => {
			mountedRef.current = false;
			if (blobUrl) URL.revokeObjectURL(blobUrl);
		};
	}, [src]);

	return <img {...rest} src={resolvedSrc} onLoad={onLoad} onError={onError} />;
};

export default CachedImage;
