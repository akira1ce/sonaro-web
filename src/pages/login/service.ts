import { QRKeyResponse } from "@/types/music";
import { get } from "@/utils/http";

/** 获取登录二维码的密钥 */
export const apiGetLoginQRKey = async () => {
	return get<QRKeyResponse>(`/login/qr/key?timestamp=${Date.now()}`);
};

/** 获取登录二维码的状态 */
export const apiGetLoginStatus = async () => {
	return get<any>(`/login/status?timestamp=${Date.now()}`);
};

/** 创建登录二维码 */
export const apiCreateLoginQR = async (key: string) => {
	return get<QRKeyResponse>(`/login/qr/create?key=${key}&qrimg=true&timestamp=${Date.now()}`);
};

/** 检查登录二维码的状态 */
export const apiCheckLoginQR = async (key: string) => {
	return get<QRKeyResponse>(`/login/qr/check?key=${key}&timestamp=${Date.now()}`);
};
