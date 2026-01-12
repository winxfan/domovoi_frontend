'use client';

import { Container, Typography, Box } from '@mui/material';

export default function DisclaimerPage() {
	return (
		<main>
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="md">
					<Typography component="h1" variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
						Дисклеймер
					</Typography>

					<Typography variant="subtitle2" color="text.secondary" sx={{ mb: 3 }}>
						Ограничение ответственности и отказ от гарантий
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 2 }}>
						Сервис GKHacker предоставляет результаты анализа «как есть».
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 2 }}>
						Информация не является юридической консультацией и не гарантирует перерасчет начислений.
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 2 }}>
						Анализ осуществляется автоматически, без участия специалиста. Система может допускать ошибки распознавания и интерпретации данных.
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 2 }}>
						Администрация не несет ответственности за действия Пользователя, совершенные на основе результатов анализа, а также за возможные расхождения между результатами анализа и фактическими начислениями.
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 2 }}>
						Сервис не гарантирует получение перерасчета со стороны управляющих компаний (УК) или ресурсоснабжающих организаций (РСО).
					</Typography>
				</Container>
			</Box>
		</main>
	);
}
