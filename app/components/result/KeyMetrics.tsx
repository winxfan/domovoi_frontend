'use client';

import { Box, Paper, Typography } from '@mui/material';
import type { KeyMetric } from '@/types/result';

type KeyMetricsProps = {
	metrics: KeyMetric[];
};

export default function KeyMetrics({ metrics }: KeyMetricsProps) {
	return (
		<Box
			sx={{
				display: 'grid',
				gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
				gap: 2,
			}}
		>
			{metrics.map((metric) => (
				<Paper
					key={metric.label}
					elevation={0}
					sx={{
						height: '100%',
						borderRadius: 1,
						px: 2.5,
						py: 2,
						border: '1px solid rgba(46, 46, 101, 0.08)',
						backgroundColor: 'rgba(255,255,255,0.9)',
					}}
				>
					<Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
						{metric.label}
					</Typography>
					<Typography variant="h6" sx={{ fontWeight: 800 }}>
						{metric.value}
					</Typography>
					{metric.helper ? (
						<Typography variant="caption" color="text.secondary">
							{metric.helper}
						</Typography>
					) : null}
				</Paper>
			))}
		</Box>
	);
}



