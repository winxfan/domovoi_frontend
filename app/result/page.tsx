'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Box, Container, CircularProgress, Typography, Alert, Snackbar } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import { userAtom } from '@/state/user';
import { getAnalysis, getAnalysisHistory, downloadAnalysisPdf } from '@/utils/api';

export default function ResultPage() {
	const searchParams = useSearchParams();
	const router = useRouter();
	const [user] = useAtom(userAtom);
	const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity?: 'success' | 'error' }>({
		open: false,
		message: '',
	});

	const analysisId = searchParams.get('id');

	// Запрос данных анализа
	const {
		data: analysis,
		isLoading: isLoadingAnalysis,
		isError: isErrorAnalysis,
		error: analysisError,
	} = useQuery({
		queryKey: ['analysis', analysisId],
		queryFn: () => {
			if (!analysisId) {
				throw new Error('Analysis ID is required');
			}
			return getAnalysis(analysisId);
		},
		enabled: !!analysisId,
	});

	// Запрос истории анализов
	const { data: history } = useQuery({
		queryKey: ['analysis-history'],
		queryFn: () => getAnalysisHistory(),
		enabled: !!user?.id, // Загружаем историю только для авторизованных пользователей
	});

	// Обработка кнопки "Поделиться"
	const handleShare = () => {
		if (!analysis) return;

		const shareUrl = `${window.location.origin}/result?id=${analysis.id}`;
		navigator.clipboard
			.writeText(shareUrl)
			.then(() => {
				setSnackbar({
					open: true,
					message: 'Ссылка скопирована в буфер обмена',
					severity: 'success',
				});
			})
			.catch(() => {
				setSnackbar({
					open: true,
					message: 'Не удалось скопировать ссылку',
					severity: 'error',
				});
			});
	};

	// Обработка скачивания PDF
	const handleDownloadPdf = async () => {
		if (!analysis) return;

		// Проверка авторизации
		if (!user?.id) {
			setSnackbar({
				open: true,
				message: 'Для скачивания PDF необходимо авторизоваться',
				severity: 'error',
			});
			return;
		}

		try {
			const blob = await downloadAnalysisPdf(analysis.id);
			const url = window.URL.createObjectURL(blob);
			const a = document.createElement('a');
			a.href = url;
			a.download = `analysis-${analysis.id}.pdf`;
			document.body.appendChild(a);
			a.click();
			window.URL.revokeObjectURL(url);
			document.body.removeChild(a);

			setSnackbar({
				open: true,
				message: 'PDF успешно скачан',
				severity: 'success',
			});
		} catch (error) {
			setSnackbar({
				open: true,
				message: 'Ошибка при скачивании PDF',
				severity: 'error',
			});
		}
	};

	// Обработка загрузки новых анализов
	const handleUploadNew = () => {
		router.push('/#hero-upload');
	};

	// Закрытие snackbar
	const handleCloseSnackbar = () => {
		setSnackbar({ ...snackbar, open: false });
	};

	// Если нет ID в query параметрах
	if (!analysisId) {
		return (
			<Container maxWidth="lg" sx={{ py: 4 }}>
				<Alert severity="error" sx={{ borderRadius: 1 }}>
					<Typography variant="h6" sx={{ mb: 1 }}>
						Ошибка: не указан ID анализа
					</Typography>
					<Typography variant="body2">
						Пожалуйста, перейдите по корректной ссылке или загрузите новые анализы.
					</Typography>
				</Alert>
			</Container>
		);
	}

	// Состояние загрузки
	if (isLoadingAnalysis) {
		return (
			<Container maxWidth="lg" sx={{ py: 8 }}>
				<Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
					<CircularProgress size={60} />
				</Box>
			</Container>
		);
	}

	// Состояние ошибки
	if (isErrorAnalysis || !analysis) {
		return (
			<Container maxWidth="lg" sx={{ py: 4 }}>
				<Alert severity="error" sx={{ borderRadius: 1 }}>
					<Typography variant="h6" sx={{ mb: 1 }}>
						Ошибка загрузки анализа
					</Typography>
					<Typography variant="body2">
						{analysisError instanceof Error
							? analysisError.message
							: 'Не удалось загрузить данные анализа. Пожалуйста, попробуйте позже.'}
					</Typography>
				</Alert>
			</Container>
		);
	}

	return (
		<>
			<Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
				
			</Container>

			<Snackbar
				open={snackbar.open}
				autoHideDuration={4000}
				onClose={handleCloseSnackbar}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
			>
				<Alert
					onClose={handleCloseSnackbar}
					severity={snackbar.severity || 'info'}
					sx={{ width: '100%', borderRadius: 1 }}
				>
					{snackbar.message}
				</Alert>
			</Snackbar>
		</>
	);
}

