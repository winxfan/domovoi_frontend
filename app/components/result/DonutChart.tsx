'use client';

import { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import type { DonutSlice } from '@/types/result';
import { formatCurrency } from '@/utils/format';

type DonutChartProps = {
	data: DonutSlice[];
	total: number;
	potentialOverpayment: number;
};

const fallbackColors = ['#7B6BFF', '#2CE7FF', '#355CFF', '#FF8F8F', '#6BFF8A', '#2E2E65'];

export default function DonutChart({ data, total, potentialOverpayment }: DonutChartProps) {
	const { gradient } = useMemo(() => {
		if (!total || total <= 0 || !data.length) {
			return { gradient: 'conic-gradient(#e0e0e0 0deg 360deg)' };
		}

		let currentAngle = 0;
		const parts: string[] = [];

		data.forEach((slice, index) => {
			const angle = (slice.value / total) * 360;
			const color = slice.color ?? fallbackColors[index % fallbackColors.length];
			const start = currentAngle.toFixed(2);
			const end = (currentAngle + angle).toFixed(2);
			parts.push(`${color} ${start}deg ${end}deg`);
			currentAngle += angle;
		});

		return { gradient: `conic-gradient(${parts.join(', ')})` };
	}, [data, total]);

	return (
		<Box sx={{ position: 'relative', width: 260, height: 260, mx: 'auto' }}>
			<Box
				sx={{
					width: '100%',
					height: '100%',
					borderRadius: '50%',
					backgroundImage: gradient,
					boxShadow: '0 12px 48px rgba(53, 92, 255, 0.18)',
				}}
			/>
			<Box
				sx={{
					position: 'absolute',
					inset: 32,
					borderRadius: '50%',
					backgroundColor: '#fff',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					textAlign: 'center',
					px: 2,
					boxShadow: 'inset 0 0 0 1px rgba(123, 107, 255, 0.12)',
				}}
			>
				<Typography variant="body2" color="text.secondary">
					Потрачено всего
				</Typography>
				<Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
					{formatCurrency(total)}
				</Typography>
				<Typography variant="caption" color="text.secondary">
					Возможная переплата
				</Typography>
				<Typography variant="body1" color="error.main" sx={{ fontWeight: 700 }}>
					{formatCurrency(potentialOverpayment)}
				</Typography>
			</Box>
		</Box>
	);
}

