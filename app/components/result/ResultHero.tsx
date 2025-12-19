'use client';

import { alpha, useTheme } from '@mui/material/styles';
import { Box, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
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

	const metrics = [
		{ label: 'Период анализа', value: address.period },
		{ label: 'Адресов', value: addressesCount.toString() },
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
				border: `1px solid ${alpha(baseColor, 0.25)}`,
				background: `linear-gradient(135deg, ${alpha(baseColor, 0.12)}, rgba(255,255,255,0.9))`,
			}}
		>
			<Grid container spacing={4} alignItems="center">
				<Grid item xs={12} md={6}>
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
						<Typography variant="body1" sx={{ fontWeight: 700 }}>
							Возможная переплата: <Box component="span" color="error.main">{formatCurrency(address.potentialOverpayment)}</Box>
						</Typography>
						<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 1 }}>
							{address.donut.map((slice, index) => {
								const colorPalette = ['#7B6BFF', '#2CE7FF', '#355CFF', '#FF8F8F', '#6BFF8A', '#2E2E65'];
								const dotColor = slice.color ?? colorPalette[index % colorPalette.length];
								return (
									<Stack
										key={slice.label}
										direction="row"
										spacing={1}
										alignItems="center"
										sx={{
											px: 1.5,
											py: 0.75,
											borderRadius: 2,
											border: '1px solid rgba(46,46,101,0.08)',
											backgroundColor: 'rgba(255,255,255,0.8)',
										}}
									>
										<Box
											sx={{
												width: 12,
												height: 12,
												borderRadius: '50%',
												backgroundColor: dotColor,
											}}
										/>
										<Typography variant="body2">{slice.label}</Typography>
										<Typography variant="body2" sx={{ fontWeight: 700 }}>
											{formatCurrency(slice.value)}
										</Typography>
									</Stack>
								);
							})}
						</Box>
					</Stack>
				</Grid>
				<Grid item xs={12} md={6}>
					<DonutChart
						data={address.donut}
						total={address.totalSpent}
						potentialOverpayment={address.potentialOverpayment}
					/>
				</Grid>
			</Grid>

			<Box mt={4}>
				<KeyMetrics metrics={metrics} />
			</Box>
		</Paper>
	);
}

