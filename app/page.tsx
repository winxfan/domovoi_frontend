import type { Metadata } from 'next';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import HomeUploadSection from '@/components/home/HomeUploadSection';

type InfoItem = {
	icon: string;
	title: string;
	description: string;
};

type ChecklistItem = {
	label: string;
	icon?: string;
};

export const revalidate = 3600;

export const metadata: Metadata = {
	title: 'Верните деньги за коммунальные услуги — проверка квитанций Домовой.рф',
		description:
		'Домовой.рф проверяет квитанции ЖКХ по закону, показывает ошибки и возможную переплату за 3 года. Загрузите квитанции без регистрации и узнайте, можно ли вернуть деньги.',
};

const recalculationReasons: InfoItem[] = [
	{
		icon: '🚫',
		title: 'Услуги оказывались не полностью',
		description: 'Отключали воду, отопление, электричество дольше нормы',
	},
	{
		icon: '🧾',
		title: 'Ошибка в тарифах или нормативах',
		description: 'Применили неверный тариф или допустили техническую ошибку',
	},
	{
		icon: '🧮',
		title: 'Неверные показания счётчиков',
		description: 'Ошибка снятия, поломка прибора, поздняя передача показаний',
	},
	{
		icon: '✈️',
		title: 'Вы отсутствовали в квартире',
		description: 'Более 5 дней подряд при оплате по нормативам',
	},
	{
		icon: '🌡',
		title: 'Низкое качество услуг',
		description: 'Горячая вода ниже 60 °C, холод в квартире, слабое давление газа',
	},
];

const automaticChecks: string[] = [
	'сверяем тарифы и нормативы по региону',
	'проверяем формулы начислений',
	'находим расхождения между «начислено» и «должно быть»',
	'показываем сумму возможной переплаты',
	'указываем период и услугу, по которой есть проблема',
];

const allowedServices: ChecklistItem[] = [
	{ icon: '✅', label: 'Холодная и горячая вода' },
	{ icon: '✅', label: 'Электроэнергия' },
	{ icon: '✅', label: 'Газ' },
	{ icon: '✅', label: 'Отопление' },
	{ icon: '✅', label: 'Вывоз ТКО' },
];

const restrictedServices: ChecklistItem[] = [
	{ icon: '❌', label: 'Общедомовые нужды (ОДН)' },
	{ icon: '❌', label: 'Управление домом' },
	{ icon: '❌', label: 'Содержание жилья' },
	{ icon: '❌', label: 'Домофон, охрана, видеонаблюдение' },
	{ icon: '❌', label: 'Капитальный ремонт' },
];

const deliverables: InfoItem[] = [
	{ icon: '💰', title: 'Сумма переплаты', description: 'Считаем, сколько можно вернуть' },
	{ icon: '📆', title: 'Периоды', description: 'Показываем месяцы и годы перерасчёта' },
	{ icon: '🧾', title: 'Объяснение ошибки', description: 'Где несоответствие и почему' },
	{ icon: '📝', title: 'Документы', description: 'Что понадобится для заявления' },
];

const stepsAfterCheck: string[] = [
	'Вы находите ошибку в квитанциях',
	'Домовой.рф показывает основание',
	'Вы подаёте заявление в УК / РСО',
	'Получаете ответ в течение 5 рабочих дней',
	'В следующей квитанции сумма уменьшается',
];

const documentsList: string[] = [
	'квитанции с ошибками',
	'показания счётчиков',
	'документы об отсутствии (при необходимости)',
	'акт о некачественной услуге (если есть)',
];

const trustPoints: string[] = [
	'Мы не храним ФИО плательщиков',
	'Используем только открытые данные',
	'Сервис носит информационный характер',
	'Не подключаемся к банкам и Госуслугам',
];

function SectionTitle({ children, subtitle }: { children: string; subtitle?: string }) {
	return (
		<Stack spacing={1} sx={{ mb: 3 }}>
			<Typography component="h2" variant="h4" sx={{ fontWeight: 800 }}>
				{children}
			</Typography>
			{subtitle ? (
				<Typography color="text.secondary" variant="body1">
					{subtitle}
				</Typography>
			) : null}
		</Stack>
	);
}

function ReasonCards() {
	return (
		<Box
			sx={{
				display: 'grid',
				gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
				gap: 2,
			}}
		>
			{recalculationReasons.map((item) => (
				<Card key={item.title} sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
					<CardContent>
						<Stack direction="row" spacing={1.5} alignItems="flex-start">
							<Typography variant="h4" component="span">
								{item.icon}
							</Typography>
							<Stack spacing={0.5}>
								<Typography variant="h6" sx={{ fontWeight: 700 }}>
									{item.title}
								</Typography>
								<Typography variant="body2" color="text.secondary">
									{item.description}
								</Typography>
							</Stack>
						</Stack>
					</CardContent>
				</Card>
			))}
		</Box>
	);
}

function Checklist({ title, items }: { title: string; items: ChecklistItem[] }) {
	return (
		<Card sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
			<CardContent>
				<Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
					{title}
				</Typography>
				<Stack spacing={1}>
					{items.map((item) => (
						<Stack direction="row" spacing={1} alignItems="center" key={item.label}>
							{item.icon ? (
								<Typography component="span" variant="body1">
									{item.icon}
								</Typography>
							) : null}
							<Typography variant="body1">{item.label}</Typography>
						</Stack>
					))}
				</Stack>
			</CardContent>
		</Card>
	);
}

function BulletList({ items }: { items: string[] }) {
	return (
		<Stack component="ul" spacing={1.25} sx={{ pl: 0, listStyle: 'none', m: 0 }}>
			{items.map((item) => (
				<Box key={item} component="li">
					<Stack direction="row" spacing={1} alignItems="flex-start">
						<Chip label="•" size="small" sx={{ fontWeight: 700 }} />
						<Typography variant="body1">{item}</Typography>
					</Stack>
				</Box>
			))}
		</Stack>
	);
}

function HeroSection() {
	return (
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="lg">
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
						gap: 4,
						alignItems: 'center',
					}}
				>
					<Stack spacing={2.5}>
						<Typography component="h1" sx={{ fontWeight: 900, fontSize: { xs: '2rem', md: '2.75rem' } }}>
							Верните деньги за коммунальные услуги — если в квитанциях есть ошибки
						</Typography>
						<Typography variant="h6" color="text.secondary">
							Домовой.рф проверяет квитанции ЖКХ по закону и показывает, где возможен перерасчёт за последние 3 года
						</Typography>
						<Typography variant="body2" color="text.secondary">
							На основе открытых данных ГИС ЖКХ и Постановления Правительства №354
					</Typography>
						<Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems="flex-start">
							<Button variant="contained" size="large" href="#hero-upload">
								Загрузить квитанции и проверить
							</Button>
							<Typography variant="body2" color="text.secondary">
								Без регистрации и ограничений
					</Typography>
						</Stack>
					</Stack>
					<Box id="hero-upload" sx={{ height: '100%' }}>
						<HomeUploadSection />
					</Box>
				</Box>
			</Container>
		</Box>
	);
}

function WhatServiceDoes() {
	return (
		<Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
			<Container maxWidth="lg">
				<SectionTitle
					subtitle="Домовой.рф ищет правовые основания автоматически, чтобы вы сразу видели, где есть переплата и за что можно требовать перерасчёт."
				>
					Мы автоматически ищем основания для перерасчёта
				</SectionTitle>
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: '1fr', md: '7fr 5fr' },
						gap: 3,
						alignItems: 'center',
					}}
				>
					<Box>
						<BulletList items={automaticChecks} />
						<Button variant="outlined" size="large" sx={{ mt: 3 }} href="#hero-upload">
							Проверить свои квитанции
						</Button>
					</Box>
					<Box>
						<Card sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', p: { xs: 2, md: 3 } }}>
							<Typography variant="subtitle1" color="text.secondary">
								Пример результата
							</Typography>
							<Stack spacing={2.5} sx={{ mt: 1 }}>
								<Box
									sx={{
										position: 'relative',
										width: 200,
										height: 200,
										mx: 'auto',
										borderRadius: '50%',
										background:
											'conic-gradient(#1976d2 0deg 140deg, #90caf9 140deg 260deg, #e3f2fd 260deg 360deg)',
										display: 'flex',
										alignItems: 'center',
										justifyContent: 'center',
									}}
								>
									<Box
										sx={{
											width: 120,
											height: 120,
											borderRadius: '50%',
											bgcolor: 'background.paper',
											display: 'flex',
											alignItems: 'center',
											justifyContent: 'center',
											flexDirection: 'column',
											textAlign: 'center',
											boxShadow: 1,
										}}
									>
										<Typography variant="caption" color="text.secondary">
											Потрачено всего
										</Typography>
										<Typography variant="h6" sx={{ fontWeight: 800 }}>
											48 320 ₽
										</Typography>
										<Typography variant="caption" color="success.main" sx={{ mt: 0.5 }}>
											Переплата: 3 240 ₽
										</Typography>
									</Box>
								</Box>
								<Stack spacing={1}>
									<Typography variant="body1" sx={{ fontWeight: 700 }}>
										Переплата выявлена из-за неверного тарифа на горячую воду
									</Typography>
									<Typography variant="body2" color="text.secondary">
										Основание: тариф не соответствует региональному на дату начисления
									</Typography>
								</Stack>
							</Stack>
						</Card>
					</Box>
				</Box>
			</Container>
					</Box>
	);
}

function ServicesScope() {
	return (
		<Box sx={{ py: { xs: 5, md: 8 } }}>
			<Container maxWidth="lg">
				<SectionTitle>Что подлежит перерасчёту, а что — нет</SectionTitle>
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
						gap: 3,
					}}
				>
					<Checklist title="Можно пересчитать" items={allowedServices} />
					<Checklist title="Нельзя пересчитать" items={restrictedServices} />
				</Box>
				<Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
					Эти ограничения установлены действующим законодательством
				</Typography>
				</Container>
			</Box>
	);
}

function LimitationNotice() {
	return (
			<Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
				<Container maxWidth="lg">
				<Card
					sx={{
						borderRadius: 3,
						border: '1px solid',
						borderColor: 'divider',
						p: { xs: 3, md: 4 },
						textAlign: { xs: 'center', md: 'left' },
					}}
				>
					<Stack spacing={2}>
						<Typography component="h3" variant="h5" sx={{ fontWeight: 800 }}>
							Перерасчёт возможен только за последние 3 года
						</Typography>
						<Typography variant="body1" color="text.secondary">
							По закону вернуть переплату можно только за 3 года с момента обнаружения ошибки (ст. 196 ГК РФ)
						</Typography>
						<Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="flex-start" alignItems="center">
							<Button variant="contained" size="large" href="#hero-upload">
								Проверить квитанции за 3 года
							</Button>
							<Typography variant="body2" color="text.secondary">
								Лучше не тянуть: срок ограничен
							</Typography>
						</Stack>
					</Stack>
				</Card>
				</Container>
			</Box>
	);
}

function DeliverablesSection() {
	return (
			<Box sx={{ py: { xs: 5, md: 8 } }}>
			<Container maxWidth="lg">
				<SectionTitle>Что вы получите после проверки</SectionTitle>
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
						gap: 2,
					}}
				>
					{deliverables.map((item) => (
						<Card key={item.title} sx={{ height: '100%', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
							<CardContent>
								<Stack spacing={1}>
									<Typography variant="h4" component="span">
										{item.icon}
									</Typography>
									<Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
										{item.title}
									</Typography>
									<Typography variant="body2" color="text.secondary">
										{item.description}
									</Typography>
								</Stack>
							</CardContent>
						</Card>
					))}
				</Box>
			</Container>
		</Box>
	);
}

function StepsSection() {
	return (
		<Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
			<Container maxWidth="lg">
				<SectionTitle subtitle="Простой путь от ошибки в квитанции до уменьшения суммы в платёжке.">
					Как происходит перерасчёт после проверки
				</SectionTitle>
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
						gap: 2,
					}}
				>
					{stepsAfterCheck.map((step, index) => (
						<Card key={step} sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
							<CardContent>
								<Stack direction="row" spacing={1.5} alignItems="flex-start">
									<Chip label={index + 1} color="primary" />
									<Typography variant="body1">{step}</Typography>
								</Stack>
							</CardContent>
						</Card>
					))}
				</Box>
				<Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
					Деньги возвращаются в виде уменьшения будущих начислений
				</Typography>
				</Container>
			</Box>
	);
}

function DocumentsSection() {
	return (
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="lg">
				<SectionTitle>Какие документы могут понадобиться</SectionTitle>
				<BulletList items={documentsList} />
				<Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
					Точный перечень зависит от причины перерасчёта
				</Typography>
			</Container>
		</Box>
	);
}

function TrustSection() {
	return (
		<Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
			<Container maxWidth="lg">
				<SectionTitle>Доверие и безопасность</SectionTitle>
				<Box
					sx={{
						display: 'grid',
						gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
						gap: 2,
					}}
				>
					{trustPoints.map((point) => (
						<Card key={point} sx={{ borderRadius: 2, border: '1px solid', borderColor: 'divider', height: '100%' }}>
							<CardContent>
								<Stack direction="row" spacing={1.5} alignItems="flex-start">
									<Typography component="span" variant="body1">
										•
									</Typography>
									<Typography variant="body1">{point}</Typography>
								</Stack>
							</CardContent>
						</Card>
					))}
				</Box>
				<Alert severity="info" sx={{ mt: 3 }}>
					Сервис предоставляет информационные материалы и не заменяет юридическую консультацию.
				</Alert>
			</Container>
		</Box>
	);
}

function FinalCTA() {
	return (
		<Box sx={{ py: { xs: 6, md: 10 } }}>
			<Container maxWidth="md">
				<Card
					sx={{
						borderRadius: 3,
						border: '1px solid',
						borderColor: 'divider',
						textAlign: 'center',
						p: { xs: 3, md: 4 },
					}}
				>
					<Stack spacing={2.5} alignItems="center">
						<Typography component="h3" variant="h5" sx={{ fontWeight: 800 }}>
							Проверьте квитанции ЖКХ и узнайте, можно ли вернуть деньги
						</Typography>
						<Typography variant="body1" color="text.secondary">
							Бесплатно • Без регистрации • По закону
						</Typography>
						<Button variant="contained" size="large" href="#hero-upload">
							Загрузить квитанции
						</Button>
					</Stack>
				</Card>
				</Container>
			</Box>
	);
}

export default function Page() {
	return (
		<main>
			<HeroSection />

			<Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
				<Container maxWidth="lg">
					<SectionTitle subtitle="Все эти случаи предусмотрены ст. 157 ЖК РФ и Постановлением №354">
						В каких случаях положен перерасчёт за ЖКУ
					</SectionTitle>
					<ReasonCards />
				</Container>
			</Box>

			<WhatServiceDoes />

			<ServicesScope />

			<LimitationNotice />

			<DeliverablesSection />

			<StepsSection />

			<DocumentsSection />

			<TrustSection />

			<FinalCTA />
		</main>
	);
}
