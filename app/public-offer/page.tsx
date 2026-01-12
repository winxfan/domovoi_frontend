'use client';

import { Container, Typography, Box } from '@mui/material';
import Link from 'next/link';

export default function PublicOfferPage() {
	return (
		<main>
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="md">
					<Typography component="h1" variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
						Публичная оферта
					</Typography>

					<Typography variant="subtitle2" color="text.secondary" sx={{ mb: 3 }}>
						Публичная оферта на оказание информационных услуг
					</Typography>

					<Typography color="text.secondary" sx={{ mb: 3 }}>
						Настоящий документ является официальным предложением
						<br />
						<strong>ИП Резбаева Данила Эдуардовича</strong>
						<br />
						(ИНН 021904517407, ОГРНИП 325028000186815)
						<br />
						в соответствии со ст. 437 ГК РФ.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						1. Предмет договора
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						1.1. Администрация оказывает Пользователю информационные услуги по автоматизированному анализу квитанций ЖКХ.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						1.2. Услуги предоставляются в электронном виде.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						2. Стоимость услуг
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						2.1. Стоимость анализа квитанций:
					</Typography>
					<Box component="ul" sx={{ pl: 3, mb: 1 }}>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							период 6 месяцев — <strong>490 рублей</strong>;
						</Typography>
						<Typography component="li" color="text.secondary" sx={{ mb: 0.5 }}>
							период 1 год — <strong>750 рублей</strong>;
						</Typography>
						<Typography component="li" color="text.secondary">
							период 3 года — <strong>1189 рублей</strong>.
						</Typography>
					</Box>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						2.2. Формирование заявления на перерасчет — <strong>249 рублей</strong>.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						3. Порядок оплаты и оказания услуг
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						3.1. Оплата производится в безналичной форме через платежные системы, доступные в Сервисе.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						3.2. Услуга считается оказанной в момент предоставления Пользователю результата анализа или сформированного заявления.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						4. Возврат денежных средств
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 1 }}>
						4.1. Услуги относятся к цифровым.
					</Typography>
					<Typography color="text.secondary" sx={{ mb: 2 }}>
						4.2. Возврат денежных средств возможен исключительно в случае технической невозможности оказания услуги по вине Администрации.
					</Typography>

					<Typography variant="h5" sx={{ fontWeight: 700, mt: 4, mb: 1 }}>
						5. Контактная информация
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
