'use client';

import { alpha, useTheme } from '@mui/material/styles';
import { Box, Chip, Paper, Stack, Typography } from '@mui/material';
import type { AddressResult, SummaryStatus } from '@/types/result';
import DonutChart from './DonutChart';
import KeyMetrics from './KeyMetrics';
import { formatCurrency } from '@/utils/format';

type ResultHeroProps = {
	address: AddressResult;
	addressesCount: number;
};

const STATUS_LABEL: Record<SummaryStatus, string> = {
	ok: 'Начисления корректны',
	warning: 'Возможна переплата',
	error: 'Обнаружены ошибки',
};

export default function ResultHero({ address, addressesCount }: ResultHeroProps) {
	const theme = useTheme();

	const baseColor =
		address.summaryStatus === 'ok'
			? theme.palette.success.main
			: address.summaryStatus === 'warning'
				? theme.palette.warning.main
				: theme.palette.error.main;

	const backgroundAlpha = address.summaryStatus === 'warning' ? 0.24 : 0.12;
	const borderAlpha = address.summaryStatus === 'warning' ? 0.35 : 0.25;

	const metrics = [
		{ label: 'Период анализа', value: address.period },
		{ label: 'Услуг с отклонениями', value: address.servicesWithIssues.toString() },
		{ label: 'Общая сумма платежей', value: formatCurrency(address.totalSpent) },
	];

	return (
		<Paper
			elevation={0}
			sx={{
				borderRadius: 3,
				px: { xs: 2, md: 4 },
				py: { xs: 3, md: 4 },
				border: `1px solid ${alpha(baseColor, borderAlpha)}`,
				background: `linear-gradient(135deg, ${alpha(baseColor, backgroundAlpha)}, rgba(255,255,255,0.92))`,
			}}
		>
			<Stack spacing={3}>
				<Stack spacing={1.5}>
					<Chip
						label={STATUS_LABEL[address.summaryStatus]}
						color={
							address.summaryStatus === 'ok'
								? 'success'
								: address.summaryStatus === 'warning'
									? 'warning'
									: 'error'
						}
						sx={{ alignSelf: 'flex-start', fontWeight: 700 }}
					/>
					<Typography variant="h4" sx={{ fontWeight: 800 }}>
						Структура расходов по адресу
					</Typography>
					<Typography variant="body1" color="text.secondary">
						{address.label}
					</Typography>
				</Stack>

				<Box sx={{ width: '100%' }}>
					<DonutChart
						data={address.donut}
						total={address.totalSpent}
						potentialOverpayment={address.potentialOverpayment}
					/>
				</Box>
			</Stack>

			<Box mt={4}>
				<KeyMetrics metrics={metrics} />
			</Box>
		</Paper>
	);
}

