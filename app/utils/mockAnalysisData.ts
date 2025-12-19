import type { Analysis, AnalysisHistoryItem } from '@/types/analysis';

// Моковые данные для анализа (по структуре максимально близко к mock.json)
export const mockAnalysisData: Record<string, Analysis> = {
	// Общий анализ мочи — пример полностью соответствует mock.json
	'3': {
		id: '3',
		createdAt: '2020-09-15T10:00:00Z',
		analysisType: 'urine',
		patientInfo: {
			name: 'Аноним',
			gender: 'male',
			isAdult: true,
			isPregnant: false,
			age: 30,
			ageUnit: 'years',
			examinationDate: '2020-09-15T10:00:00Z',
			organizationName: '1_аЬ5сап',
			studyName: 'Общий анализ мочи',
			biomaterial: 'Моча разовая',
		},
		parameters: [
			{ name: 'urine_general_tsvet', value: 'желтый', status: 'normal', note: 'Показатель в норме.' },
			{ name: 'urine_general_prozrachnost', value: 'полная', status: 'normal', note: 'Показатель в норме.' },
			{
				name: 'urine_general_otnositelnaya_plotnost',
				value: 1.015,
				status: 'normal',
				note: 'Показатель в норме (референс: 1,010-1,025 г/мл).',
			},
			{ name: 'urine_general_ph', value: 5.0, status: 'normal', note: 'Показатель в норме.' },
			{ name: 'urine_general_belok', value: 0.0, status: 'normal', note: 'Показатель в норме.' },
			{ name: 'urine_general_glyukoza', value: 'не обнаружено', status: 'normal', note: 'Показатель в норме.' },
			{ name: 'urine_general_bilirubin', value: 'не обнаружено', status: 'normal', note: 'Показатель в норме.' },
			{
				name: 'urine_general_urobilinogen',
				value: 0.0,
				status: 'normal',
				note: 'Показатель в норме.',
			},
			{ name: 'urine_general_ketony', value: 'не обнаружено', status: 'normal', note: 'Показатель в норме.' },
			{ name: 'urine_general_nitrity', value: 'не обнаружено', status: 'normal', note: 'Показатель в норме.' },
			{
				name: 'urine_general_ploskiy_epiteliy',
				value: 'до 27,5 кл/мкл (0-2 в п/з)',
				status: 'normal',
				note: 'Показатель в норме (референс: до 27,5 кл/мкл, 0-2 в п/з).',
			},
			{
				name: 'urine_general_perehodnyy_epiteliy',
				value: 'до 4,5 кл/мкл (0-1 в п/з)',
				status: 'normal',
				note: 'Показатель в норме (референс: до 4,5 кл/мкл, 0-1 в п/з).',
			},
			{
				name: 'urine_general_gialinovye_tsilindry',
				value: 'до 2,5 Ед/мкл',
				status: 'normal',
				note: 'Показатель в норме (референс: до 2,5 Ед/мкл, не обнаружено).',
			},
			{
				name: 'urine_general_zernistye_tsilindry',
				value: 'до 1,7 Ед/мкл',
				status: 'normal',
				note: 'Показатель в норме (референс: до 1,7 Ед/мкл, не обнаружено).',
			},
			{
				name: 'urine_general_eritrotsity',
				value: 'до 16,5 кл/мкл (0-0-1 в препарате)',
				status: 'normal',
				note: 'Показатель в норме (референс: до 16,5 кл/мкл, 0-0-1 в препарате).',
			},
			{
				name: 'urine_general_leykotsity',
				value: 'до 27,5 кл/мкл (0-1 в п/з)',
				status: 'normal',
				note: 'Показатель в норме (референс: до 27,5 кл/мкл, 0-1 в п/з).',
			},
			{
				name: 'urine_general_sliz',
				value: 'до 27,5 Ед/мкл',
				status: 'normal',
				note: 'Показатель в норме (референс: до 27,5 Ед/мкл, не обнаружено).',
			},
			{ name: 'urine_general_soli', value: 0.0, status: 'normal', note: 'Показатель в норме (не обнаружено).' },
			{
				name: 'urine_general_bakterii',
				value: 'до 3,9 кл/мкл',
				status: 'normal',
				note: 'Показатель в норме (референс: до 3,9 кл/мкл, не обнаружено).',
			},
			{
				name: 'urine_general_drozhzhevye_kletki',
				value: 'не обнаружено',
				status: 'normal',
				note: 'Показатель в норме.',
			},
		],
		recommendations: {
			general: 'Все показатели в пределах нормы.',
			vitamins: null,
			doctor: null,
			vitaminsCodes: null,
			doctorsCodes: null,
		},
		shareId: null,
		userId: 'user-1',
	},
	// Кровь (структура приведена к новому типу параметров/рекомендаций)
	'1': {
		id: '1',
		createdAt: '2024-01-15T10:30:00Z',
		analysisType: 'blood',
		patientInfo: {
			name: 'Иванов Иван Иванович',
			gender: 'male',
			isAdult: true,
			isPregnant: false,
			age: 35,
			ageUnit: 'years',
			examinationDate: '2024-01-15T10:30:00Z',
			organizationName: 'ГБУЗ "Городская поликлиника №1"',
			studyName: 'Общеклиническое исследование крови',
			biomaterial: 'Кровь с ЭДТА',
		},
		parameters: [
			{ name: 'hemoglobin', value: 138, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'rbc', value: 4.2, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'wbc', value: 8.5, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'platelets', value: 180, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'glucose', value: 5.8, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'cholesterol_total', value: 6.2, status: 'high', note: 'Незначительно повышен общий холестерин.' },
			{ name: 'vitamin_b12', value: 180, status: 'low', note: 'Пониженный уровень витамина B12.' },
			{ name: 'ferritin', value: 45, status: 'normal', note: 'В пределах референсных значений.' },
		],
		recommendations: {
			general:
				'Большинство показателей находятся в пределах нормы. Обратите внимание на уровень холестерина, который немного повышен. Рекомендуется пересмотреть рацион питания, уменьшить потребление жирной пищи и увеличить физическую активность.',
			vitamins:
				'Обнаружен пониженный уровень витамина B12. Рекомендуется обсудить с врачом возможность приёма витамина B12 в виде добавки. Также стоит включить в рацион продукты, богатые B12: мясо, рыбу, яйца, молочные продукты.',
			doctor:
				'При повышенном уровне холестерина и пониженном B12 рекомендуется обратиться к терапевту для консультации. Врач поможет составить план коррекции показателей и при необходимости назначит дополнительные обследования.',
			vitaminsCodes: null,
			doctorsCodes: null,
		},
		shareId: 'share-123',
		userId: 'user-1',
	},
	// Биохимия (также приведена к новому формату параметров/рекомендаций)
	'2': {
		id: '2',
		createdAt: '2024-01-10T14:20:00Z',
		analysisType: 'biochemistry',
		patientInfo: {
			name: 'Петрова Мария Сергеевна',
			gender: 'female',
			isAdult: true,
			isPregnant: false,
			age: 28,
			ageUnit: 'years',
			examinationDate: '2024-01-10T14:20:00Z',
			organizationName: 'ООО "Медицинский центр Здоровье"',
			studyName: 'Биохимическое исследование крови',
			biomaterial: 'Сыворотка крови',
		},
		parameters: [
			{ name: 'alt', value: 45, status: 'high', note: 'Незначительное повышение АЛТ.' },
			{ name: 'ast', value: 38, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'creatinine', value: 85, status: 'normal', note: 'В пределах референсных значений.' },
			{ name: 'urea', value: 4.5, status: 'normal', note: 'В пределах референсных значений.' },
		],
		recommendations: {
			general:
				'Обнаружено незначительное повышение АЛТ, что может указывать на проблемы с печенью. Рекомендуется исключить алкоголь, жирную пищу и обратиться к врачу для дальнейшего обследования.',
			vitamins:
				'Для поддержания здоровья печени можно рассмотреть приём гепатопротекторов и витаминов группы B. Однако перед приёмом любых добавок обязательно проконсультируйтесь с врачом.',
			doctor:
				'Рекомендуется обратиться к гастроэнтерологу или терапевту для консультации по поводу повышенного АЛТ. Возможно, потребуется УЗИ печени и дополнительные анализы.',
			vitaminsCodes: null,
			doctorsCodes: null,
		},
		shareId: null,
		userId: 'user-1',
	},
};

// Моковая история анализов
export const mockAnalysisHistory: AnalysisHistoryItem[] = [
	{
		id: '1',
		createdAt: '2024-01-15T10:30:00Z',
		analysisType: 'blood',
	},
	{
		id: '2',
		createdAt: '2024-01-10T14:20:00Z',
		analysisType: 'biochemistry',
	},
	{
		id: '3',
		createdAt: '2020-09-15T10:00:00Z',
		analysisType: 'urine',
	},
];

// Функция для получения моковых данных анализа
export function getMockAnalysis(id: string): Analysis | null {
	return mockAnalysisData[id] || null;
}

// Функция для получения моковой истории
export function getMockAnalysisHistory(): AnalysisHistoryItem[] {
	return mockAnalysisHistory;
}

