export type ParameterStatus = 'normal' | 'high' | 'low';

// Единицы измерения возраста в данных анализа и базе medicalParameters.json
export type AgeUnit = 'days' | 'months' | 'years';

// Базовый параметр анализа, который приходит с бэкенда (см. mock.json)
export type AnalysisParameter = {
	name: string;
	value: number | string | null;
	status: ParameterStatus;
	note?: string | null;
};

// Точка для графиков/визуализаций, где уже есть числовое значение и диапазон нормы
export type ChartPoint = {
	name: string;
	value: number;
	normalMin: number;
	normalMax: number;
	unit: string | null;
	status: ParameterStatus;
};

export type AnalysisRecommendations = {
	general: string | null;
	vitamins: string | null;
	doctor: string | null;
	vitaminsCodes: string[] | null;
	doctorsCodes: string[] | null;
};

export type AnalysisType = 'blood' | 'urine' | 'biochemistry' | 'general';

export type PatientGender = 'male' | 'female';

export type PatientInfo = {
	// Имя пациента (может быть анонимизировано)
	name: string;
	gender: PatientGender;
	isAdult: boolean;
	isPregnant?: boolean;
	age: number;
	ageUnit: AgeUnit;
	examinationDate: string;
	organizationName: string;
	studyName: string; // Название исследования
	biomaterial: string; // Исследованные биоматериалы
};

export type Analysis = {
	id: string;
	createdAt: string;
	analysisType: AnalysisType;
	patientInfo: PatientInfo;
	parameters: AnalysisParameter[];
	recommendations: AnalysisRecommendations;
	shareId: string | null; // null если приватно
	userId: string | null;
};

export type AnalysisHistoryItem = {
	id: string;
	createdAt: string;
	analysisType: AnalysisType;
};

