'use client';

import { Button, Paper, Stack, Typography } from '@mui/material';
import { formatCurrency } from '@/utils/format';

type ActionSummaryProps = {
	overpayment: number;
	period: string;
	address: string;
	onAction: (message: string) => void;
};

export default function ActionSummary({ overpayment, period, address, onAction }: ActionSummaryProps) {
	return (
		<Paper
			elevation={0}
			sx={{
				px: { xs: 2.5, md: 3.5 },
				py: { xs: 2.5, md: 3 },
				borderRadius: 3,
				border: '1px solid rgba(46,46,101,0.08)',
				background: 'linear-gradient(135deg, rgba(53,92,255,0.12), rgba(123,107,255,0.08))',
			}}
		>
			<Stack spacing={1.5}>
				<Typography variant="h5" sx={{ fontWeight: 800 }}>
					Возможная переплата: {formatCurrency(overpayment)}
				</Typography>
				<Typography variant="body1" color="text.secondary">
					Период: {period} • Адрес: {address}
				</Typography>
				<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
					<Button
						variant="contained"
						color="primary"
						onClick={() => onAction('Подготовим шаблон заявления после подключения API')}
					>
						Получить готовое заявление
					</Button>
					<Button
						variant="outlined"
						color="secondary"
						onClick={() => onAction('Проверка за 3 года будет доступна после интеграции')}
					>
						Проверить квитанции за 3 года
					</Button>
					<Button
						variant="text"
						onClick={() => onAction('Можно загрузить дополнительные квитанции на главной')}
					>
						Загрузить дополнительные квитанции
					</Button>
				</Stack>
			</Stack>
		</Paper>
	);
}

