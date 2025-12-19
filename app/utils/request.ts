import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE } from '../config';

// Глобальное хранилище IP (для использования в interceptor)
let globalUserIp: string | undefined;

// Функция для установки IP (вызывается из providers.tsx)
export function setUserIp(ip: string | undefined) {
	globalUserIp = ip;
}

// Функция для получения IP
function getUserIp(): string | undefined {
	// Сначала пытаемся получить из глобальной переменной
	if (globalUserIp) {
		return globalUserIp;
	}
	
	// Если нет в глобальной переменной, пытаемся получить из cookie
	try {
		if (typeof document !== 'undefined') {
			const cookies = document.cookie.split(';');
			for (const cookie of cookies) {
				const [name, value] = cookie.trim().split('=');
				if (name === 'user_ip' && value) {
					globalUserIp = value; // Кэшируем для следующих запросов
					return value;
				}
			}
		}
	} catch {
		// игнорируем ошибки
	}
	return undefined;
}

// Создаем экземпляр axios с базовой конфигурацией
const axiosInstance: AxiosInstance = axios.create({
	baseURL: API_BASE,
	timeout: 30000,
	withCredentials: true,
	headers: {
		'Content-Type': 'application/json',
	},
});

// Интерцептор запросов
axiosInstance.interceptors.request.use(
	(config: InternalAxiosRequestConfig) => {
		// Добавляем IP пользователя в заголовок, если он доступен
		const userIp = getUserIp();
		if (userIp) {
			config.headers['x-user-ip'] = userIp;
		}
		return config;
	},
	(error: AxiosError) => {
		return Promise.reject(error);
	}
);

// Интерцептор ответов
axiosInstance.interceptors.response.use(
	(response) => {
		return response;
	},
	(error: AxiosError) => {
		// Обработка ошибок на уровне axios
		if (error.response) {
			// Сервер вернул ответ с кодом ошибки
			const status = error.response.status;
			const data = error.response.data;
			
			// Можно добавить специфичную обработку ошибок
			if (status === 401) {
				// Неавторизован
			} else if (status === 403) {
				// Доступ запрещен
			} else if (status === 404) {
				// Не найдено
			} else if (status === 500) {
				// Ошибка сервера
			}
		} else if (error.request) {
			// Запрос был отправлен, но ответа не получено
			console.error('Network error:', error.request);
		} else {
			// Ошибка при настройке запроса
			console.error('Error:', error.message);
		}
		
		return Promise.reject(error);
	}
);

export default axiosInstance;

