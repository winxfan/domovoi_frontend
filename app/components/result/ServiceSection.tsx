'use client';

import {
	Box,
	Chip,
	Divider,
	Paper,
	Stack,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
	Typography,
} from '@mui/material';
import type { ServiceBlock } from '@/types/result';
import { formatCurrency } from '@/utils/format';

type ServiceSectionProps = {
	service: ServiceBlock;
};

const formatTariff = (value: number | string) => (typeof value === 'number' ? formatCurrency(value) : value);

const formatNullable = (value: string | number | null) => {
	if (value === null || value === undefined) return '—';
	return value;
};

export default function ServiceSection({ service }: ServiceSectionProps) {
	const hasIssues = service.issuesCount > 0 || service.overpayment > 0;

	return (
		<Paper
			elevation={0}
			sx={{
				borderRadius: 3,
				px: { xs: 2, md: 3 },
				py: { xs: 2.5, md: 3 },
				border: '1px solid rgba(46,46,101,0.08)',
				backgroundColor: 'rgba(255,255,255,0.95)',
			}}
		>
			<Stack spacing={1.5}>
				<Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
					<Typography variant="h5" sx={{ fontWeight: 800, mr: 1 }}>
						{service.name}
					</Typography>
					<Chip
						label={
							hasIssues
								? `Отклонений: ${service.issuesCount}`
								: 'Отклонений не найдено'
						}
						color={hasIssues ? 'warning' : 'success'}
					/>
					{hasIssues ? (
						<Chip
							label={`Возможная переплата: ${formatCurrency(service.overpayment)}`}
							color="error"
							variant="outlined"
						/>
					) : null}
				</Stack>
				<Typography variant="body2" color="text.secondary">
					Поставщик: {service.provider} • Период: {service.period}
				</Typography>
				<Typography variant="body1">{service.description}</Typography>
				<Typography variant="body2" color="text.secondary">
					Формула расчёта: {service.formula}
				</Typography>
			</Stack>

			<Box mt={3}>
				<Table size="small">
					<TableHead>
						<TableRow>
							<TableCell>Дата</TableCell>
							<TableCell>Предыдущее</TableCell>
							<TableCell>Текущее</TableCell>
							<TableCell>Тариф</TableCell>
							<TableCell>Норматив</TableCell>
							<TableCell>Ед. изм.</TableCell>
							<TableCell>Начислено</TableCell>
							<TableCell>Должно быть</TableCell>
							<TableCell>Отклонение</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{service.rows.map((row) => {
							const deviationPositive = row.deviation > 0;
							return (
								<TableRow key={`${service.key}-${row.date}`}>
									<TableCell>{row.date}</TableCell>
									<TableCell>{formatNullable(row.previous)}</TableCell>
									<TableCell>{formatNullable(row.current)}</TableCell>
									<TableCell>{formatTariff(row.tariff)}</TableCell>
									<TableCell>{formatNullable(row.normative)}</TableCell>
									<TableCell>{row.unit}</TableCell>
									<TableCell>{formatCurrency(row.charged)}</TableCell>
									<TableCell>{formatCurrency(row.expected)}</TableCell>
									<TableCell sx={{ color: deviationPositive ? 'error.main' : 'success.main', fontWeight: 700 }}>
										{deviationPositive ? formatCurrency(row.deviation) : '—'}
									</TableCell>
								</TableRow>
							);
						})}
					</TableBody>
				</Table>
			</Box>

			<Divider sx={{ my: 2 }} />

			<Stack spacing={0.5}>
				<Typography variant="body1" sx={{ fontWeight: 700 }}>
					Причина отклонений
				</Typography>
				<Typography variant="body2" color="text.secondary">
					{service.reason}
				</Typography>
				<Typography variant="caption" color="text.secondary">
					Источник: {service.source}
				</Typography>
			</Stack>
		</Paper>
	);
}

