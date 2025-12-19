import type { Metadata } from 'next';
import { Fragment } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import HomeUploadSection from '@/components/home/HomeUploadSection';
import HowToUseSteps from '@/components/HowToUseSteps';
import InfoBlock from '@/components/InfoBlock';
import FAQSection from '@/components/FAQSection';
import Alert from '@mui/material/Alert';
import infoblock1 from '@/assets/infoblock1.webp';
import infoblock2 from '@/assets/infoblock2.webp';
import infoblock3 from '@/assets/infoblock3.webp';
import Banner1 from '@/assets/banner-1.webp';
import faqItems from '../faq.json';

const HOW_TO_USE_STEPS = [
	{
		title: '📸 Загрузите результаты анализов',
		description:
			'Загрузите фотографию результатов анализов, медицинский документ или введите данные вручную. Убедитесь, что текст на фото хорошо читается и полностью помещается в кадр - так ИИ точнее распознает все показатели.',
	},
	{
		title: '🔍 Автоматическая обработка',
		description:
			'Наш ИИ распознает все показатели из ваших анализов, сравнит их с нормативными значениями и подготовит подробную расшифровку. При необходимости можно загрузить дополнительные документы для полного обследования.',
	},
	{
		title: '📊 Получите подробную расшифровку',
		description:
			'Получите понятную расшифровку анализов с визуализацией показателей, рекомендациями по питанию и витаминам, а также информацией о том, за чем стоит следить. Все результаты сохраняются в вашем профиле для отслеживания динамики ⚡💊',
	},
] as const;

export const DEFAULT_PAGE_DESCRIPTION =
	'Загрузите результаты анализов и получите подробную расшифровку от ИИ. Узнайте, что в норме, за чем следить, какие витамины пропить. История анализов сохраняется в профиле. Сервис полностью бесплатный 📊💊';

const DEFAULT_INFO_BLOCKS = [
	{
		title: '⚡ Мгновенная расшифровка анализов',
		description:
			'Получайте подробную расшифровку результатов анализов за секунды. Просто загрузите фото или документ - ИИ распознает все показатели, сравнит с нормами и выдаст понятную расшифровку. Узнайте, что в норме, а на что стоит обратить внимание. Быстро, удобно и без необходимости искать информацию в интернете.',
		image: infoblock1,
		imagePosition: 'left' as const,
		buttonText: 'Расшифровать анализы',
		buttonHref: '#hero-upload',
	},
	{
		title: '💊 Персональные рекомендации',
		description:
			'Наш ИИ не просто расшифровывает анализы - он даёт персональные рекомендации. Узнайте, какие витамины и БАДы могут помочь, за какими показателями стоит следить, и получите советы по поддержанию здоровья. Все рекомендации основаны на ваших конкретных результатах анализов.',
		image: infoblock2,
		imagePosition: 'right' as const,
		buttonText: 'Получить рекомендации',
		buttonHref: '#hero-upload',
	},
	{
		title: '📊 История анализов в профиле',
		description:
			'Все ваши расшифровки сохраняются в личном профиле. Отслеживайте динамику показателей, сравнивайте результаты разных периодов и наблюдайте за изменениями. Данные хранятся обезличенно и безопасно. Полный контроль над вашим здоровьем в одном месте.',
		image: infoblock3,
		imagePosition: 'left' as const,
		buttonText: 'Загрузить анализы',
		buttonHref: '#hero-upload',
	},
] as const;

export const revalidate = 3600;

export const metadata: Metadata = {
	title: 'Расшифровка анализов бесплатно с помощью ИИ — подробная интерпретация результатов',
	description:
		'Загрузите результаты анализов и получите подробную расшифровку от ИИ. Узнайте, что в норме, за чем следить, какие витамины пропить. История анализов сохраняется в профиле. Сервис полностью бесплатный.',
};

function asUrl(mod: any): string {
	return typeof mod === 'string' ? mod : (mod && typeof mod.src === 'string' ? mod.src : '');
}

export type PageInfoBlock = {
	title: string;
	description: string;
};

export type PageContentProps = {
	title: string;
	description?: string;
	infoBlocks?: PageInfoBlock[];
};

function resolveInfoBlocks(infoBlocks?: PageInfoBlock[]) {
	return DEFAULT_INFO_BLOCKS.map((block, index) => ({
		...block,
		title: infoBlocks?.[index]?.title ?? block.title,
		description: infoBlocks?.[index]?.description ?? block.description,
	}));
}

function splitDescription(text: string): string[] {
	return text
		.split(/(?<=[.!?])\s+/u)
		.map((part) => part.trim())
		.filter(Boolean);
}

export function PageContent({ title, description, infoBlocks }: PageContentProps) {
	const resolvedBlocks = resolveInfoBlocks(infoBlocks);
	const heroDescription = description ?? DEFAULT_PAGE_DESCRIPTION;
	const heroDescriptionLines = splitDescription(heroDescription);

	return (
		<main>
			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="lg">
					<Typography
						component="h1"
						align="center"
						sx={{ fontWeight: 800, mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}
					>
						{title}
					</Typography>
					<Typography align="center" color="text.secondary" sx={{ mb: { xs: 4, md: 6 } }}>
						{heroDescriptionLines.length === 0
							? heroDescription
							: heroDescriptionLines.map((line, index) => (
									<Fragment key={`${line}-${index}`}>
										{line}
										{index < heroDescriptionLines.length - 1 && <br />}
									</Fragment>
							  ))}
					</Typography>

					<Alert severity="info" sx={{ mb: { xs: 4, md: 6 }, maxWidth: 800, mx: 'auto' }}>
						<strong>Важно:</strong> Данный сервис предоставляет информационную расшифровку анализов и не заменяет консультацию врача. При наличии отклонений или вопросов обязательно обратитесь к специалисту.
					</Alert>

					<Box
						sx={{
							display: 'grid',
							gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
							gap: { xs: 2, md: 3 },
							alignItems: 'stretch',
						}}
					>
						<Box
							component="img"
							src={Banner1.src}
							alt="Медицинские анализы"
							loading="lazy"
							sx={{ width: '100%', borderRadius: 1, display: 'block', objectFit: 'cover' }}
						/>
						<Box id="hero-upload" sx={{ height: '100%' }}>
							<HomeUploadSection />
						</Box>
					</Box>
				</Container>
			</Box>

			<Box sx={{ py: { xs: 5, md: 8 }, bgcolor: 'background.paper' }}>
				<Container maxWidth="lg">
					<HowToUseSteps steps={HOW_TO_USE_STEPS} />
				</Container>
			</Box>

			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="lg" sx={{ display: 'grid', gap: 3 }}>
					{resolvedBlocks.map((block) => (
						<InfoBlock
							key={block.title}
							title={block.title}
							description={block.description}
							image={asUrl(block.image)}
							buttonText={block.buttonText}
							buttonHref={block.buttonHref}
							imagePosition={block.imagePosition}
						/>
					))}
				</Container>
			</Box>

			<Box sx={{ py: { xs: 5, md: 8 } }}>
				<Container maxWidth="lg">
					<FAQSection title="Частые вопросы" faqItems={faqItems} />
				</Container>
			</Box>
		</main>
	);
}

export default function Page() {
	return (
		<PageContent
			title="Расшифровка анализов бесплатно с помощью ИИ 🏥"
			description={DEFAULT_PAGE_DESCRIPTION}
			infoBlocks={DEFAULT_INFO_BLOCKS.map(({ title, description }) => ({ title, description }))}
		/>
	);
}
