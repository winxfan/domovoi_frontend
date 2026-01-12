'use client';

import { Container, Typography, Box } from '@mui/material';
import Link from 'next/link';

export default function UserAgreementPage() {
	return (
		<main>
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="md">
					<Typography component="h1" variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
						Пользовательское соглашение
					</Typography>

					<Typography variant="subtitle2" color="text.secondary" sx={{ mb: 3 }}>
						Пользовательское соглашение сервиса GKHacker
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 3 }}>
						Настоящее Пользовательское соглашение (далее — «Соглашение») регулирует отношения между
						<strong> Индивидуальным предпринимателем Резбаевым Данилом Эдуардовичем</strong>
						<br />
						(ИНН 021904517407, ОГРНИП 325028000186815),
						<br />
						далее — «Администрация»,
						<br />
						и пользователем сети Интернет (далее — «Пользователь») при использовании:
					</Typography>

					<Box component="ul" sx={{ pl: 3, mb: 3 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 1 }}>
							сайта{' '}
							<Link href="https://gkhacker.ru" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
								https://gkhacker.ru
							</Link>
						</Typography>
						<Typography component="li" color="text.secondary">
							Telegram-бота{' '}
							<Link href="https://t.me/zhkhacker_bot" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
								https://t.me/zhkhacker_bot
							</Link>
						</Typography>
					</Box>

					<Typography color="text.secondary" sx={{ mb: 4 }}>
						(далее совместно — «Сервис»).
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						1. Общие положения
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						1.1. Использование Сервиса означает полное и безоговорочное принятие Пользователем условий настоящего Соглашения.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						1.2. В случае несогласия с условиями Пользователь обязан прекратить использование Сервиса.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						1.3. Администрация вправе изменять условия Соглашения в одностороннем порядке без предварительного уведомления.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						2. Описание сервиса
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						2.1. Сервис предоставляет Пользователю возможность:
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 1 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							загружать изображения квитанций за жилищно-коммунальные услуги через сайт или Telegram-бот;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							получать автоматизированный анализ начислений на основе распознавания текста;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							сопоставлять данные квитанций с открытыми нормативами и тарифами, размещенными в ГИС ЖКХ;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							просматривать результаты анализа на сайте Сервиса;
						</Typography>
						<Typography component="li" color="text.secondary">
							формировать проекты заявлений на перерасчет в управляющие компании (УК) или ресурсоснабжающие организации (РСО).
						</Typography>
					</Box>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						2.2. Сервис носит <strong>информационный характер</strong> и не является государственной информационной системой.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						3. Бесплатный и платный функционал
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						3.1. Пользователь вправе бесплатно загрузить до 3 (трех) квитанций в тестовом режиме.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						3.2. Расширенный функционал предоставляется на платной основе в соответствии с условиями{' '}
						<Link href="/public-offer" style={{ color: 'inherit', textDecoration: 'underline' }}>
							Публичной оферты
						</Link>
						.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						4. Ограничение ответственности
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						4.1. Анализ осуществляется автоматически, без участия специалиста.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						4.2. Система может допускать ошибки распознавания и интерпретации данных.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						4.3. Администрация не несет ответственности за:
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 1 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							действия Пользователя, совершенные на основе результатов анализа;
						</Typography>
						<Typography component="li" color="text.secondary">
							возможные расхождения между результатами анализа и фактическими начислениями.
						</Typography>
					</Box>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						4.4. Сервис не гарантирует получение перерасчета со стороны УК или РСО.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						5. Контактная информация
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						Поддержка Пользователей осуществляется по следующим каналам:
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
