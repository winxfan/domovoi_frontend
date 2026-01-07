import axiosInstance from './request';
import { API_BASE } from '../config';
import type { Analysis, AnalysisHistoryItem } from '@/types/analysis';
import { getMockAnalysis, getMockAnalysisHistory } from './mockAnalysisData';

// Типы для API ответов
export type UserResponse = {
	id: string;
	username: string;
	avatarId: number;
	tokens?: number;
	tokensUsedAsAnon?: number;
	isAuthorized?: boolean;
	isHaveEmail?: boolean;
	name?: string;
};

export type AvatarInfo = {
	animalId: number;
	animalRu: string;
	displayName: string;
	avatarUrl?: string;
};

export type JobInfo = {
	id: string;
	status: 'queued' | 'processing' | 'done' | 'failed';
	inputS3Url?: string;
	detectedText?: string;
	generatedText?: string;
	errorMessage?: string | null;
};

export type JobService = {
	id: string;
	normative: string | null;
	normativeValueInGisZkh: string | null;
	value: string | null;
	prevValue: string | null;
	consumption: string | null;
	scope: string | null;
	amount: string | null;
	recalculationAmount: string | null;
	tariff: string | null;
	tariffValueInGisZkh: string | null;
	utilityServiceCode: string | null;
	utilityServiceId: number | null;
	startDate: string | null;
	endDate: string | null;
	typeCalculation: string | null;
	houseId: string | null;
	apartmentId: string | null;
	organizationId: string | null;
	normativeId: string | null;
	tariffId: string | null;
	normativeStatus: string | null;
	tariffStatus: string | null;
	isOdn: boolean;
	isCalculate: boolean;
};

export type JobWithServices = {
	id: string;
	userId: string | null;
	createdAt: string | null;
	updatedAt: string | null;
	user: {
		id: string;
		username: string;
		avatarId: number | null;
	} | null;
	receiptId: string | null;
	house: {
		id: string | null;
		address: string | null;
	} | null;
	managementCompany: {
		id: string;
		fullName?: string | null;
		shortName?: string | null;
		legalAddress?: string | null;
		actualAddress?: string | null;
		inn?: string | null;
		ogrn?: string | null;
		kpp?: string | null;
		website?: string | null;
		phone?: string | null;
		email?: string | null;
		orgType?: string | null;
		orgSubtype?: string | null;
		administrativeTerritory?: string | null;
		administrativeTerritoryOktmCode?: string | null;
		isSuspicious?: boolean | null;
		suspicionReason?: string | null;
		suspicionScore?: number | null;
		licenseNumber?: string | null;
		licenseIssuedDate?: string | null;
		licenseExpiryDate?: string | null;
		description?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	} | null;
	organizations: {
		id: string;
		fullName?: string | null;
		shortName?: string | null;
		legalAddress?: string | null;
		actualAddress?: string | null;
		inn?: string | null;
		ogrn?: string | null;
		kpp?: string | null;
		website?: string | null;
		phone?: string | null;
		email?: string | null;
		orgType?: string | null;
		orgSubtype?: string | null;
		administrativeTerritory?: string | null;
		administrativeTerritoryOktmCode?: string | null;
		isSuspicious?: boolean | null;
		suspicionReason?: string | null;
		suspicionScore?: number | null;
		licenseNumber?: string | null;
		licenseIssuedDate?: string | null;
		licenseExpiryDate?: string | null;
		description?: string | null;
		createdAt?: string | null;
		updatedAt?: string | null;
	}[];
	services: JobService[];
};

export type PaymentIntentResponse = {
	id: string;
	provider: string;
	amountRub: number;
	currency: string;
	paymentUrl?: string | null;
	payment_url?: string | null;
	reference: string;
	paymentId?: string | null;
	tariffId: string;
	tokens: number;
};

// API функции

/**
 * Авторизация анонимного пользователя
 */
export const authUser = async (userIp?: string): Promise<UserResponse> => {
	// IP будет автоматически добавлен через interceptor, но можно передать явно
	const headers: Record<string, string> = {};
	if (userIp) {
		headers['x-user-ip'] = userIp;
	}
	const { data } = await axiosInstance.post<UserResponse>('/api/v1/auth-user', {}, { headers });
	return data;
};

/**
 * Обмен кода VK ID на токены
 */
export const exchangeVkIdCode = async (params: {
	code: string;
	deviceId: string;
	codeVerifier: string;
	marketingConsent?: boolean;
}): Promise<UserResponse> => {
	const { data } = await axiosInstance.post<UserResponse>('/api/v1/auth/oauth/vk-id/exchange', {
		code: params.code,
		deviceId: params.deviceId,
		codeVerifier: params.codeVerifier,
		marketingConsent: params.marketingConsent,
	});
	return data;
};

/**
 * Привязка email к пользователю
 */
export const bindEmail = async (params: {
	userId: string;
	email: string;
	isAcceptedPromo?: boolean;
}): Promise<UserResponse> => {
	const { data } = await axiosInstance.post<UserResponse>(
		`/api/v1/users/${params.userId}/email`,
		{
			email: params.email.trim(),
			is_accepted_promo: params.isAcceptedPromo || undefined,
		}
	);
	return data;
};

/**
 * Получение информации об аватаре
 */
export const getAvatarInfo = async (): Promise<AvatarInfo> => {
	// Используем fetch для локального API route, так как это Next.js route handler
	const res = await fetch('/api/avatar-info', { cache: 'no-store' });
	if (!res.ok) {
		throw new Error('Failed to fetch avatar info');
	}
	return res.json();
};

/**
 * Создание задачи на обработку изображения
 */
export const createJob = async (params: {
	image: File;
	userId?: string;
	userIp?: string;
}): Promise<{ jobId: string; status: string; tokensLeft?: number }> => {
	const formData = new FormData();
	formData.append('image', params.image, params.image.name);
	if (params.userId) {
		formData.append('userId', params.userId);
		formData.append('user_id', params.userId); // alias для бэка
	}

	try {
		console.log('[api:createJob] request', {
			image: { name: params.image.name, size: params.image.size, type: params.image.type },
			userId: params.userId,
			userIp: params.userIp,
		});
		const { data } = await axiosInstance.post<{ jobId: string; status: string; tokensLeft?: number }>(
			'/api/v1/job',
			formData,
			{
				headers: {
					'Content-Type': 'multipart/form-data',
					// Передаём IP вручную, если он есть и не был установлен через interceptor
					...(params.userIp ? { 'x-user-ip': params.userIp } : {}),
				},
			}
		);
		console.log('[api:createJob] response', data);
		return data;
	} catch (error) {
		console.error('[api:createJob] failed', error);
		throw error;
	}
};

/**
 * Получение статуса задачи
 */
export const getJobStatus = async (jobId: string): Promise<JobInfo> => {
	const { data } = await axiosInstance.get<JobInfo>(`/api/v1/job/${jobId}`);
	return data;
};

/**
 * Получение задачи с услугами (новая ручка /job/{job_id})
 */
export const getJobWithServices = async (jobId: string): Promise<JobWithServices> => {
	const { data } = await axiosInstance.get<JobWithServices>(`/api/v1/job/${jobId}`);
	return data;
};

/**
 * Создание payment intent
 */
export const createPaymentIntent = async (params: {
	userId: string;
	tariffId: string;
	description?: string;
	idempotencyKey?: string;
}): Promise<PaymentIntentResponse> => {
	const headers: Record<string, string> = {
		'Content-Type': 'application/json',
	};
	if (params.idempotencyKey) {
		headers['Idempotency-Key'] = params.idempotencyKey;
	}

	const { data } = await axiosInstance.post<PaymentIntentResponse>(
		'/api/v1/payments/intents',
		{
			user_id: params.userId,
			tariff_id: params.tariffId,
			provider: 'yookassa',
			description: params.description,
		},
		{ headers }
	);
	return data;
};

/**
 * Получение данных анализа по ID (мок)
 */
export const getAnalysis = async (id: string): Promise<Analysis> => {
	// В реальном приложении здесь будет запрос к API
	// const { data } = await axiosInstance.get<Analysis>(`/api/v1/analysis/${id}`);
	// return data;
	
	// Моковая реализация
	const mockData = getMockAnalysis(id);
	if (!mockData) {
		throw new Error(`Analysis with id ${id} not found`);
	}
	
	// Имитируем задержку сети
	await new Promise((resolve) => setTimeout(resolve, 500));
	
	return mockData;
};

/**
 * Получение истории анализов (мок)
 */
export const getAnalysisHistory = async (): Promise<AnalysisHistoryItem[]> => {
	// В реальном приложении здесь будет запрос к API
	// const { data } = await axiosInstance.get<AnalysisHistoryItem[]>('/api/v1/analysis/history');
	// return data;
	
	// Моковая реализация
	await new Promise((resolve) => setTimeout(resolve, 300));
	return getMockAnalysisHistory();
};

/**
 * Скачивание PDF анализа (мок)
 */
export const downloadAnalysisPdf = async (id: string): Promise<Blob> => {
	// В реальном приложении здесь будет запрос к API
	// const { data } = await axiosInstance.get(`/api/v1/analysis/${id}/pdf`, {
	// 	responseType: 'blob',
	// });
	// return data;
	
	// Моковая реализация - создаем пустой PDF
	await new Promise((resolve) => setTimeout(resolve, 1000));
	
	// Создаем простой текстовый файл как мок PDF
	const text = `Расшифровка анализов #${id}\n\nЭто моковый PDF файл.`;
	return new Blob([text], { type: 'application/pdf' });
};

