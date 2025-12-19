'use client';

import { ReactNode } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from './theme';
import { Provider as JotaiProvider, useAtom } from 'jotai';
import { userAtom } from '@/state/user';
import { useEffect } from 'react';
import { avatarUrlById } from '@/components/avatar/images';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import { authUser } from './utils/api';
import { setUserIp } from './utils/request';

// Создаем QueryClient с настройками по умолчанию
const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: 1,
			staleTime: 5 * 60 * 1000, // 5 минут
		},
	},
});

function UserBootstrap() {
	const [user, setUser] = useAtom(userAtom);

	// Получение IP пользователя
	useEffect(() => {
		let cancelled = false;
		(async () => {
			// Если IP уже есть, пропускаем
			if (user?.ip) return;

			try {
				const res = await fetch('https://api64.ipify.org?format=json');
				const data = (await res.json()) as { ip?: string };
				if (!cancelled && data?.ip) {
					const ip = data.ip;
					// Сохраняем IP в состояние пользователя
					setUser((prev) => ({ ...prev, ip }));
					// Устанавливаем IP в глобальное хранилище для axios interceptor
					setUserIp(ip);
					// Дублируем IP в cookie (для кросс-валидации на backend)
					try {
						document.cookie = `user_ip=${ip}; path=/; max-age=${60 * 60 * 24 * 30}`;
					} catch {
						// игнорируем ошибки установки cookie
					}
				}
			} catch {
				// игнорируем ошибки получения IP
			}
		})();
		return () => {
			cancelled = true;
		};
	}, [user?.ip, setUser]);

	// Авторизация анонима на backend (создание/получение пользователя)
	// IP будет автоматически добавлен через axios interceptor
	const { data: userData } = useQuery({
		queryKey: ['auth-user', user?.ip],
		queryFn: () => authUser(), // IP добавляется через interceptor автоматически
		enabled: !user?.id && !!user?.ip, // Запрашиваем только если пользователь еще не авторизован и IP получен
		retry: false,
	});

	useEffect(() => {
		if (userData && userData.id !== user?.id) {
			setUser((prev) => ({
				...prev,
				id: userData.id,
				username: userData.username,
				avatarId: userData.avatarId,
				avatarUrl: avatarUrlById(userData.avatarId),
				tokens: userData.tokens,
				tokensUsedAsAnon: userData.tokensUsedAsAnon,
				isAuthorized: Boolean(userData.isAuthorized),
				isHaveEmail: Boolean(userData.isHaveEmail),
			}));
		}
	}, [userData, setUser, user?.id]);

	return null;
}

export default function Providers({ children }: { children: ReactNode }) {
	return (
		<QueryClientProvider client={queryClient}>
			<JotaiProvider>
				<ThemeProvider theme={theme}>
					<CssBaseline />
					<UserBootstrap />
					{children}
				</ThemeProvider>
			</JotaiProvider>
		</QueryClientProvider>
	);
}


