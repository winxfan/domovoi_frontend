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

const fallbackColors = [
	'#7B6BFF',
	'#2CE7FF',
	'#355CFF',
	'#FF8F8F',
	'#6BFF8A',
	'#2E2E65',
	'#FFB347',
	'#00C49F',
	'#FF6B6B',
	'#4ECDC4',
];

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
		<Box
			sx={{
				display: 'grid',
				gridTemplateColumns: { xs: 'repeat(12, minmax(0, 1fr))', md: 'repeat(12, minmax(0, 1fr))' },
				gap: { xs: 2, md: 3 },
				alignItems: 'center',
			}}
		>
			<Box
				sx={{
					position: 'relative',
					width: 260,
					height: 260,
					justifySelf: 'center',
					gridColumn: { xs: 'span 12', md: 'span 4' },
				}}
			>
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

			<Box sx={{ gridColumn: { xs: 'span 12', md: 'span 8' } }}>
				<Box 
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                        gap: 1.25,
                        width: '100%',
                    }}
                >
                    {data.map((slice, index) => {
                        const color = slice.color ?? fallbackColors[index % fallbackColors.length];
                        const percent = total ? Math.round((slice.value / total) * 100) : 0;
                        return (
                            <Box
                                key={slice.label}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: 1.5,
								px: 2,
								py: 1,
                                    borderRadius: 2,
                                    border: '1px solid rgba(46,46,101,0.08)',
                                    backgroundColor: 'rgba(255,255,255,0.9)',
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Box
                                        sx={{
                                            width: 12,
                                            height: 12,
                                            borderRadius: '50%',
                                            backgroundColor: color,
                                        }}
                                    />
                                    <Typography variant="body2">{slice.label}</Typography>
                                </Box>
                                <Box sx={{ textAlign: 'right' }}>
                                    <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1 }}>
                                        {formatCurrency(slice.value)}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1 }}>
                                        {percent}%
                                    </Typography>
                                </Box>
                            </Box>
                        );
                    })}
                </Box>
			</Box>
		</Box>
	);
}

