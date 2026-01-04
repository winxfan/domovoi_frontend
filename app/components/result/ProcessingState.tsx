'use client';

import { Box, CircularProgress, Container, Paper, Typography } from '@mui/material';

type ProcessingStateProps = {
	message: string;
};

export default function ProcessingState({ message }: ProcessingStateProps) {
	return (
		<Container maxWidth="lg" sx={{ py: 6 }}>
			<Paper
				elevation={0}
				sx={{
					px: { xs: 3, md: 6 },
					py: { xs: 4, md: 6 },
					textAlign: 'center',
					borderRadius: 3,
					background: 'linear-gradient(135deg, rgba(123, 107, 255, 0.08), rgba(44, 231, 255, 0.12))',
					border: '1px solid rgba(123, 107, 255, 0.15)',
				}}
			>
				<Box display="flex" justifyContent="center" mb={3}>
					<CircularProgress size={64} />
				</Box>
				<Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
					Обрабатываем квитанции
				</Typography>
				<Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto' }}>
					{message}
				</Typography>
			</Paper>
		</Container>
	);
}



