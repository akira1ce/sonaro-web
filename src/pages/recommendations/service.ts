import { get } from "@/utils/http";
import type { RecommendResourceResponse, RecommendSongsResponse } from "./type";

export async function apiGetRecommendResource(): Promise<RecommendResourceResponse> {
	return get(`/recommend/resource`, { cache: true });
}

export async function apiGetRecommendSongs(): Promise<RecommendSongsResponse> {
	return get(`/recommend/songs`, { cache: true, cacheTime: 6000 * 60 * 2 });
}
