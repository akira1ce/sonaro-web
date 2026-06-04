import { get } from "@/utils/http";
import type { RecommendResourceResponse, RecommendSongsResponse } from "./type";

export async function apiGetRecommendResource(): Promise<RecommendResourceResponse> {
	return get(`/recommend/resource?timestamp=${Date.now()}`);
}

export async function apiGetRecommendSongs(): Promise<RecommendSongsResponse> {
	return get(`/recommend/songs?timestamp=${Date.now()}`);
}

export async function apiDislikeSong(id: number) {
	return get(`/recommend/songs/dislike?id=${id}&timestamp=${Date.now()}`);
}
