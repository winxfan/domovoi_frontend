'use client';

import { Button, Chip, Paper, Stack, Typography } from '@mui/material';
import { formatCurrency } from '@/utils/format';

type ActionSummaryProps = {
	overpayment: number;
	period: string;
	address: string;
	onAction: (message: string) => void;
	reason?: string;
};

export default function ActionSummary({ overpayment, period, address, onAction, reason }: ActionSummaryProps) {
	return (
		<Paper
			elevation={0}
			sx={{
				px: { xs: 2.5, md: 3.5 },
				py: { xs: 2.5, md: 3 },
				borderRadius: 3,
				border: '1px solid rgba(255,184,77,0.35)',
				background: 'linear-gradient(135deg, rgba(255,184,77,0.12), rgba(255,255,255,0.9))',
			}}
		>
			<Stack spacing={2}>
				<Chip
					label="⚠️ Возможна переплата"
					color="warning"
					variant="outlined"
					sx={{ alignSelf: 'flex-start', fontWeight: 700 }}
				/>

				<Typography variant="h5" sx={{ fontWeight: 800 }}>
					Мы нашли возможную переплату
				</Typography>

				<Stack spacing={0.5}>
					<Typography variant="h3" sx={{ fontWeight: 900, lineHeight: 1.1 }}>
						{formatCurrency(overpayment)}
					</Typography>
					<Typography variant="body2" color="text.secondary">
						Возможная переплата по результатам проверки
					</Typography>
					<Typography variant="body2" color="text.secondary">
						Период: {period} • Адрес: {address}
					</Typography>
					{reason ? (
						<Typography variant="body2" color="text.secondary">
							Основание: {reason}
						</Typography>
					) : null}
				</Stack>

				<Stack spacing={0.75}>
					<Typography variant="body2" color="text.secondary">
						По закону перерасчёт возможен за последние 3 года. Если ошибка подтвердится, можно уменьшить будущие
						начисления и вернуть переплату.
					</Typography>
				</Stack>

				<Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ xs: 'stretch', sm: 'center' }}>
					<Stack spacing={0.5} sx={{ flex: 1 }}>
						<Button
							variant="contained"
							color="primary"
							fullWidth
							onClick={() => onAction('Сформируем заявление на перерасчёт с указанием причин, периода и нормативов')}
						>
							Скачать заявление на перерасчёт
						</Button>
						<Typography variant="caption" color="text.secondary">
							Сформируем заявление на перерасчёт с указанием причины, периода и нормативов
						</Typography>
					</Stack>

					<Stack spacing={0.5} sx={{ flex: 1 }}>
						<Button
							variant="contained"
							color="secondary"
							fullWidth
							onClick={() => onAction('Поиск переплат за 3 года станет доступен после интеграции')}
						>
							Проверить квитанции за 3 года
						</Button>
						<Typography variant="caption" color="text.secondary">
							Найдём возможную переплату за весь доступный по закону период
						</Typography>
					</Stack>
				</Stack>

				<Typography variant="caption" color="text.secondary">
					Данные из открытых источников ГИС ЖКХ. Сервис не отправляет заявления без вашего согласия.
				</Typography>
			</Stack>
		</Paper>
	);
}

