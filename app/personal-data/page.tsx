'use client';

import { Container, Typography, Box } from '@mui/material';
import Link from 'next/link';

export default function PersonalDataPolicyPage() {
	return (
		<main>
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="md">
					<Typography component="h1" variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
						Политика обработки персональных данных
					</Typography>

					<Typography variant="subtitle2" color="text.secondary" sx={{ mb: 3 }}>
						Настоящая Политика обработки персональных данных разработана в соответствии с Федеральным законом № 152-ФЗ «О персональных данных»
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						1. Общие положения
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						1.1. Администрация осуществляет обработку персональных данных в соответствии с Федеральным законом № 152-ФЗ.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						1.2. Все серверы Сервиса расположены на территории Российской Федерации.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						1.3. Передача данных осуществляется по защищенному протоколу HTTPS.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						2. Персональные данные
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						Обрабатываемые данные:
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 1 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							telegram_username;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							telegram_user_id;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							адрес электронной почты (если указан);
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							адрес объекта недвижимости из квитанций;
						</Typography>
						<Typography component="li" color="text.secondary">
							технические данные (IP, cookies).
						</Typography>
					</Box>
					<Typography color="text.secondary" sx={{ mb: 2, fontStyle: 'italic' }}>
						<strong>ФИО Пользователя не сохраняются и игнорируются при распознавании квитанций.</strong>
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						3. Обработка изображений квитанций
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						3.1. Изображения:
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 2 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							используются исключительно для анализа;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							временно хранятся в Yandex S3;
						</Typography>
						<Typography component="li" color="text.secondary">
							автоматически удаляются после завершения обработки.
						</Typography>
					</Box>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						4. Цели обработки
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 2 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							оказание услуг Сервиса;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							улучшение качества работы и аналитики;
						</Typography>
						<Typography component="li" color="text.secondary">
							направление информационных и рекламных сообщений (при согласии).
						</Typography>
					</Box>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						5. Контакты оператора персональных данных
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						ИП Резбаев Данил Эдуардович
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 2 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							Email:{' '}
							<Link href="mailto:hello@gkhacker.ru" style={{ color: 'inherit' }}>
								hello@gkhacker.ru
							</Link>
						</Typography>
						<Typography component="li" color="text.secondary">
							Telegram:{' '}
							<Link href="https://t.me/zhkhacker_support" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
								@zhkhacker_support
							</Link>
						</Typography>
					</Box>
				</Container>
			</Box>
		</main>
	);
}
