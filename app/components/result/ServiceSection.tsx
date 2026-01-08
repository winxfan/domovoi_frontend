'use client';

import {
	Alert,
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
	TableContainer,
	Typography,
} from '@mui/material';
import type { ServiceBlock } from '@/types/result';
import { formatCurrency } from '@/utils/format';
import { getServiceMetaById } from '@/utils/serviceMeta';

type ServiceSectionProps = {
	service: ServiceBlock;
};

const formatTariff = (value: number | string | null | undefined) => {
	if (value === null || value === undefined) return '—';
	return typeof value === 'number' ? formatCurrency(value) : value;
};

const formatNullable = (value: string | number | null | undefined) => {
	if (value === null || value === undefined) return '—';
	return value;
};

const toNumber = (value: string | number | null | undefined): number | null => {
	if (value === null || value === undefined) return null;
	const normalized = typeof value === 'number' ? value : Number(String(value).replace(/\s+/g, '').replace(',', '.'));
	return Number.isFinite(normalized) ? normalized : null;
};

const buildLinePath = (points: { x: number; y: number }[], width: number, height: number) => {
	if (!points.length) return '';
	const maxY = Math.max(...points.map((p) => p.y));
	const minY = Math.min(...points.map((p) => p.y));
	const rangeY = maxY - minY || 1;
	const stepX = points.length > 1 ? width / (points.length - 1) : 0;

	return points
		.map((p, idx) => {
			const x = idx * stepX;
			const y = height - ((p.y - minY) / rangeY) * height;
			return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`;
		})
		.join(' ');
};

const TYPE_CALC_LABELS: Record<string, string> = {
	'cu standards': 'По нормативу (1)',
	'pu indications': 'По приборам учёта (2)',
	'average monthly consumption': 'Среднее мес. потребление (3)',
	'opu indications': 'По общедомовым приборам учёта (4)',
	'standards without coef': 'Норматив без коэф. (5)',
};

const TYPE_CALC_COLOR: Record<string, 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error'> = {
	'cu standards': 'info',
	'pu indications': 'success',
	'average monthly consumption': 'warning',
	'opu indications': 'secondary',
	'standards without coef': 'primary',
};

export default function ServiceSection({ service }: ServiceSectionProps) {
	const hasIssues = service.issuesCount > 0 || service.overpayment > 0;
	const meta = getServiceMetaById(service.serviceId);
	const unitName = service.unitName ?? meta?.unit_name ?? service.rows[0]?.unit ?? '';
	const isOdn = service.isOdn ?? meta?.is_odn ?? false;
	const displayName = `${meta?.emoji ?? ''} ${meta?.name ?? service.name}${isOdn ? ' (ОДН)' : ''}`.trim();
	const description = meta?.description ?? service.description;
	const formula = meta?.formula ?? service.formula;

	const chartData = service.rows
		.map((row) => {
			const charged = toNumber(row.charged);
			const expected = toNumber(row.expected);
			if (charged === null || expected === null) return null;
			return { charged, expected, label: row.date };
		})
		.filter(Boolean) as { charged: number; expected: number; label: string }[];

	const chartWidth = 560;
	const chartHeight = 240;
	const chartPadding = { left: 56, right: 12, top: 12, bottom: 36 };
	const drawableWidth = chartWidth - chartPadding.left - chartPadding.right;
	const drawableHeight = chartHeight - chartPadding.top - chartPadding.bottom;

	const chargedPath = buildLinePath(
		chartData.map((p, idx) => ({ x: idx, y: p.charged })),
		drawableWidth,
		drawableHeight,
	);
	const expectedPath = buildLinePath(
		chartData.map((p, idx) => ({ x: idx, y: p.expected })),
		drawableWidth,
		drawableHeight,
	);

	const totalCharged = chartData.reduce((acc, item) => acc + item.charged, 0);
	const totalExpected = chartData.reduce((acc, item) => acc + item.expected, 0);
	const numericTariffs = service.rows
		.map((row) => toNumber(typeof row.tariff === 'number' ? row.tariff : row.tariff))
		.filter((v): v is number => v !== null);
	const averageTariff = numericTariffs.length
		? numericTariffs.reduce((acc, v) => acc + v, 0) / numericTariffs.length
		: null;
	const numericTariffsGis = service.rows
		.map((row) => toNumber(row.tariffGis))
		.filter((v): v is number => v !== null);
	const averageTariffGis = numericTariffsGis.length
		? numericTariffsGis.reduce((acc, v) => acc + v, 0) / numericTariffsGis.length
		: null;

	const totalConsumed = service.rows.reduce((acc, row) => {
		const scope = toNumber(row.scope ?? null);
		return acc + (scope ?? 0);
	}, 0);

	// Рассчитываем ожидаемое начисление по ГИС ЖКХ
	const totalExpectedGis = service.rows.reduce((acc, row) => {
		const scope = toNumber(row.scope ?? null);
		const tariffGis = toNumber(row.tariffGis);
		if (scope !== null && tariffGis !== null) {
			return acc + scope * tariffGis;
		}
		return acc;
	}, 0);

	// Находим несовпадения тарифов и нормативов
	const tariffMismatches: Array<{ date: string; receipt: number | string; gis: number | string | null | undefined }> = [];
	const normativeMismatches: Array<{ date: string; receipt: string | number | null; gis: string | number | null | undefined }> = [];

	service.rows.forEach((row) => {
		const tariff = toNumber(row.tariff);
		const tariffGis = toNumber(row.tariffGis);
		if (tariff !== null && tariffGis !== null && tariff !== tariffGis) {
			tariffMismatches.push({
				date: row.date,
				receipt: row.tariff,
				gis: row.tariffGis ?? null,
			});
		}

		if (
			row.normative !== null &&
			row.normativeGis !== null &&
			String(row.normative).trim() !== String(row.normativeGis).trim()
		) {
			normativeMismatches.push({
				date: row.date,
				receipt: row.normative,
				gis: row.normativeGis ?? null,
			});
		}
	});

	const hasMismatches = tariffMismatches.length > 0 || normativeMismatches.length > 0;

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
						{displayName}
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
				<Typography variant="body1">{description}</Typography>
				<Typography variant="body2" color="text.secondary">
					Формула расчёта: {formula}
				</Typography>
				<Typography variant="body2" color="text.secondary">
					Единица измерения: {unitName || '—'}
				</Typography>
			</Stack>

			<Box
				mt={3}
				sx={{
					borderRadius: 2,
					border: '1px solid rgba(46,46,101,0.08)',
					p: 2,
					backgroundColor: 'rgba(255,255,255,0.9)',
				}}
			>
				<Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
					Динамика начислений
				</Typography>
				{chartData.length ? (
					<Box sx={{ width: '100%', overflowX: 'auto' }}>
						<svg width={chartWidth} height={chartHeight} role="img" aria-label="График начислений и ожидаемых начислений">
							<g transform={`translate(${chartPadding.left},${chartPadding.top})`}>
								<line
									x1={0}
									y1={drawableHeight}
									x2={drawableWidth}
									y2={drawableHeight}
									stroke="rgba(46,46,101,0.2)"
									strokeWidth={1}
								/>
								<line x1={0} y1={0} x2={0} y2={drawableHeight} stroke="rgba(46,46,101,0.2)" strokeWidth={1} />
								<path d={expectedPath} fill="none" stroke="#6BFF8A" strokeWidth={2} />
								<path d={chargedPath} fill="none" stroke="#7B6BFF" strokeWidth={3} />
							</g>

							<text x={8} y={16} fontSize={12} fill="#2E2E65">
								₽
							</text>
							<text x={chartWidth - 40} y={chartHeight - 8} fontSize={12} fill="#2E2E65">
								Время
							</text>

							{chartData.map((p, idx) => {
								const stepX = chartData.length > 1 ? drawableWidth / (chartData.length - 1) : 0;
								const x = chartPadding.left + idx * stepX;
								return (
									<text
										key={p.label}
										x={x}
										y={chartHeight - 6}
										fontSize={12}
										textAnchor="middle"
										fill="#2E2E65"
									>
										{p.label}
									</text>
								);
							})}
						</svg>
						<Stack direction="row" spacing={2} mt={1} flexWrap="wrap">
							<Stack direction="row" spacing={1} alignItems="center">
								<Box sx={{ width: 14, height: 3, bgcolor: '#7B6BFF' }} />
								<Typography variant="body2">Начислено</Typography>
							</Stack>
							<Stack direction="row" spacing={1} alignItems="center">
								<Box sx={{ width: 14, height: 3, bgcolor: '#6BFF8A' }} />
								<Typography variant="body2">Должно быть</Typography>
							</Stack>
						</Stack>
					</Box>
				) : (
					<Typography variant="body2" color="text.secondary">
						Недостаточно данных для построения графика.
					</Typography>
				)}
			</Box>

			<Box mt={3}>
				<TableContainer sx={{ overflowX: 'auto', width: '100%', maxWidth: '1200px' }}>
					<Table size="small" sx={{ minWidth: 1024 }}>
						<TableHead>
							<TableRow>
								<TableCell>Дата</TableCell>
								<TableCell>Тип расчёта</TableCell>
								<TableCell>Потреблено</TableCell>
								<TableCell>Тариф (квитанция)</TableCell>
								<TableCell>Тариф (ГИС ЖКХ)</TableCell>
								<TableCell>Норматив (квитанция)</TableCell>
								<TableCell>Норматив (ГИС ЖКХ)</TableCell>
								<TableCell>Ед. изм.</TableCell>
								<TableCell>Перерасчёт</TableCell>
								<TableCell>Начислено</TableCell>
								<TableCell>Должно быть</TableCell>
								<TableCell>Отклонение</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{service.rows.map((row) => {
								const deviationPositive = row.deviation > 0;
								const typeLabel =
									(row.typeCalculation && TYPE_CALC_LABELS[row.typeCalculation.toLowerCase()]) || row.typeCalculation || '—';
								const typeColor =
									(row.typeCalculation && TYPE_CALC_COLOR[row.typeCalculation.toLowerCase()]) || 'default';
								return (
									<TableRow key={`${service.key}-${row.date}`}>
										<TableCell>{row.date}</TableCell>
										<TableCell>
											{row.typeCalculation ? (
												<Chip
													label={typeLabel}
													variant="outlined"
													size="small"
													color={typeColor}
													sx={{ fontWeight: 600 }}
												/>
											) : (
												'—'
											)}
										</TableCell>
										<TableCell>{formatNullable(row.scope)}</TableCell>
										<TableCell sx={{ color: row.tariff && row.tariffGis && row.tariff !== row.tariffGis ? 'error.main' : undefined }}>
											{formatTariff(row.tariff)}
										</TableCell>
										<TableCell
											sx={{ color: row.tariff && row.tariffGis && row.tariff !== row.tariffGis ? 'error.main' : undefined }}
										>
											{formatTariff(row.tariffGis ?? null)}
										</TableCell>
										<TableCell
											sx={{
												color:
													row.normative &&
													row.normativeGis &&
													String(row.normative) !== String(row.normativeGis)
														? 'error.main'
														: undefined,
											}}
										>
											{formatNullable(row.normative)}
										</TableCell>
										<TableCell
											sx={{
												color:
													row.normative &&
													row.normativeGis &&
													String(row.normative) !== String(row.normativeGis)
														? 'error.main'
														: undefined,
											}}
										>
											{formatNullable(row.normativeGis ?? null)}
										</TableCell>
										<TableCell>{row.unit}</TableCell>
										<TableCell>{row.recalculation ? formatCurrency(row.recalculation) : '—'}</TableCell>
										<TableCell>{formatCurrency(row.charged)}</TableCell>
										<TableCell>{formatCurrency(row.expected)}</TableCell>
										<TableCell sx={{ color: deviationPositive ? 'error.main' : 'success.main', fontWeight: 700 }}>
											{deviationPositive ? `+${formatCurrency(Math.abs(row.deviation))}` : `-${formatCurrency(Math.abs(row.deviation))}`}
										</TableCell>
									</TableRow>
								);
							})}
						</TableBody>
					</Table>
				</TableContainer>
			</Box>

			<Divider sx={{ my: 2 }} />

			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
					gap: 3,
					mt: 2,
				}}
			>
				{/* Блок расчета по квитанции */}
				<Stack spacing={1.5}>
					<Typography variant="h6" sx={{ fontWeight: 800 }}>
						Расчет по квитанции
					</Typography>
					<Typography variant="body2" color="text.secondary">
						Формула: {formula}
					</Typography>
					<Box
						sx={{
							display: 'flex',
							flexWrap: 'wrap',
							gap: 1.5,
							alignItems: 'center',
						}}
					>
						<Paper elevation={0} sx={{ px: 2, py: 1.25, borderRadius: 2, border: '1px solid rgba(46,46,101,0.08)' }}>
							<Typography variant="body2" color="text.secondary">
								Потреблено
							</Typography>
							<Typography variant="body1" sx={{ fontWeight: 700 }}>
								{Number.isFinite(totalConsumed) && totalConsumed !== 0 ? `${totalConsumed.toFixed(2)} ${unitName}` : '—'}
							</Typography>
						</Paper>
						{averageTariff ? (
							<>
								<Typography variant="h6" sx={{ fontWeight: 700 }}>
									×
								</Typography>
								<Paper elevation={0} sx={{ px: 2, py: 1.25, borderRadius: 2, border: '1px solid rgba(46,46,101,0.08)' }}>
									<Typography variant="body2" color="text.secondary">
										Тариф (средний)
									</Typography>
									<Typography variant="body1" sx={{ fontWeight: 700 }}>
										{averageTariff.toFixed(2)} ₽
									</Typography>
								</Paper>
							</>
						) : null}
						<Typography variant="h6" sx={{ fontWeight: 700 }}>
							=
						</Typography>
						<Paper elevation={0} sx={{ px: 2, py: 1.25, borderRadius: 2, border: '1px solid rgba(46,46,101,0.08)' }}>
							<Typography variant="body2" color="text.secondary">
								Начислено
							</Typography>
							<Typography variant="body1" sx={{ fontWeight: 700 }}>
								{formatCurrency(totalCharged)}
							</Typography>
						</Paper>
					</Box>
					{hasMismatches && (
						<Alert
							severity="warning"
							sx={{
								mt: 2,
								backgroundColor: '#fff3cd',
								color: '#856404',
								border: '1px solid #ffc107',
								'& .MuiAlert-icon': {
									color: '#ff9800',
								},
							}}
						>
							<Stack spacing={1}>
								{tariffMismatches.length > 0 && (
									<Box>
										<Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
											Несовпадения тарифов:
										</Typography>
										{tariffMismatches.map((mismatch, idx) => (
											<Typography key={idx} variant="body2" sx={{ pl: 1 }}>
												• {mismatch.date}: квитанция — {formatTariff(mismatch.receipt)}, ГИС ЖКХ — {formatTariff(mismatch.gis)}
											</Typography>
										))}
									</Box>
								)}
								{normativeMismatches.length > 0 && (
									<Box>
										<Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
											Несовпадения нормативов:
										</Typography>
										{normativeMismatches.map((mismatch, idx) => (
											<Typography key={idx} variant="body2" sx={{ pl: 1 }}>
												• {mismatch.date}: квитанция — {formatNullable(mismatch.receipt)}, ГИС ЖКХ — {formatNullable(mismatch.gis)}
											</Typography>
										))}
									</Box>
								)}
							</Stack>
						</Alert>
					)}
				</Stack>

				{/* Блок расчета по ГИС ЖКХ */}
				<Stack spacing={1.5}>
					<Typography variant="h6" sx={{ fontWeight: 800 }}>
						Расчёт по ГИС ЖКХ
					</Typography>
					<Typography variant="body2" color="text.secondary">
						Формула: {formula}
					</Typography>
					<Box
						sx={{
							display: 'flex',
							flexWrap: 'wrap',
							gap: 1.5,
							alignItems: 'center',
						}}
					>
						<Paper elevation={0} sx={{ px: 2, py: 1.25, borderRadius: 2, border: '1px solid rgba(46,46,101,0.08)' }}>
							<Typography variant="body2" color="text.secondary">
								Потреблено
							</Typography>
							<Typography variant="body1" sx={{ fontWeight: 700 }}>
								{Number.isFinite(totalConsumed) && totalConsumed !== 0 ? `${totalConsumed.toFixed(2)} ${unitName}` : '—'}
							</Typography>
						</Paper>
						{averageTariffGis ? (
							<>
								<Typography variant="h6" sx={{ fontWeight: 700 }}>
									×
								</Typography>
								<Paper elevation={0} sx={{ px: 2, py: 1.25, borderRadius: 2, border: '1px solid rgba(46,46,101,0.08)' }}>
									<Typography variant="body2" color="text.secondary">
										Тариф (средний)
									</Typography>
									<Typography variant="body1" sx={{ fontWeight: 700 }}>
										{averageTariffGis.toFixed(2)} ₽
									</Typography>
								</Paper>
							</>
						) : null}
						<Typography variant="h6" sx={{ fontWeight: 700 }}>
							=
						</Typography>
						<Paper elevation={0} sx={{ px: 2, py: 1.25, borderRadius: 2, border: '1px solid rgba(46,46,101,0.08)' }}>
							<Typography variant="body2" color="text.secondary">
								Должно быть начислено
							</Typography>
							<Typography variant="body1" sx={{ fontWeight: 700 }}>
								{formatCurrency(totalExpectedGis)}
							</Typography>
						</Paper>
					</Box>
				</Stack>
			</Box>

		</Paper>
	);
}

