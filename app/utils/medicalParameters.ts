import medicalParametersJson from '../../medicalParameters.json';
import type { AgeUnit, PatientGender } from '@/types/analysis';

export type MedicalNorm = {
	age?: number;
	ageUnit?: AgeUnit;
	ageMax?: number;
	ageUnitMax?: AgeUnit;
	isAdult?: boolean;
	isChildren?: boolean;
	sex?: PatientGender;
	normalMin?: number | null;
	normalMax?: number | null;
	units?: string | null;
	note?: string;
	// Для общих анализов (например, urine_general)
	name?: string;
	parameter?: string;
};

export type MedicalParameter = {
	name: string;
	title: string;
	units: string | null;
	norms: MedicalNorm[];
	reasonsForDecrease?: string[];
	reasonsForIncrease?: string[];
	description?: string;
};

export type PatientContext = {
	age: { value: number; unit: AgeUnit };
	sex: PatientGender;
	isAdult: boolean;
};

export type ComputedNorm = {
	parameter: string | null;
	normalMin: number | null;
	normalMax: number | null;
	unit: string | null;
	displayName: string | null;
	description: string | null;
	reasonsForIncrease: string[] | null;
	reasonsForDecrease: string[] | null;
};

const medicalParameters = medicalParametersJson as MedicalParameter[];

const ageToYears = (value: number, unit: AgeUnit): number => {
	switch (unit) {
		case 'days':
			return value / 365;
		case 'months':
			return value / 12;
		case 'years':
		default:
			return value;
	}
};

const isNormMatchingPatient = (norm: MedicalNorm, patient: PatientContext): { matches: boolean; score: number } => {
	let score = 0;

	// Пол
	if (norm.sex) {
		if (norm.sex !== patient.sex) return { matches: false, score: 0 };
		score += 2;
	}

	// Взрослый / ребёнок
	if (typeof norm.isAdult === 'boolean') {
		if (norm.isAdult !== patient.isAdult) return { matches: false, score: 0 };
		score += 1;
	}
	if (typeof norm.isChildren === 'boolean') {
		const isChildren = !patient.isAdult;
		if (norm.isChildren !== isChildren) return { matches: false, score: 0 };
		score += 1;
	}

	// Возрастной диапазон
	if (typeof norm.age === 'number' && typeof norm.ageMax === 'number' && norm.ageUnit && norm.ageUnitMax) {
		const patientAgeYears = ageToYears(patient.age.value, patient.age.unit);
		const minYears = ageToYears(norm.age, norm.ageUnit);
		const maxYears = ageToYears(norm.ageMax, norm.ageUnitMax);

		if (patientAgeYears < minYears || patientAgeYears > maxYears) {
			return { matches: false, score: 0 };
		}
		score += 3;
	}

	return { matches: true, score };
};

const pickBestNorm = (norms: MedicalNorm[], patient: PatientContext): MedicalNorm | null => {
	let best: { norm: MedicalNorm; score: number } | null = null;

	for (const norm of norms) {
		const { matches, score } = isNormMatchingPatient(norm, patient);
		if (!matches) continue;
		if (!best || score > best.score) {
			best = { norm, score };
		}
	}

	return best?.norm ?? null;
};

export const findNormForParameter = (name: string, patient: PatientContext): ComputedNorm | null => {
	// 1. Попытка прямого совпадения по имени параметра
	let paramDef = medicalParameters.find((p) => p.name === name);
	let normNameForGeneral: string | undefined;

	// 2. Общий анализ (например, urine_general_tsvet)
	if (!paramDef && name.includes('_')) {
		const parts = name.split('_');
		if (parts.length >= 3) {
			const baseName = `${parts[0]}_${parts[1]}`; // urine_general
			const suffix = parts.slice(2).join('_'); // tsvet, prozrachnost и т.п.

			const generalDef = medicalParameters.find((p) => p.name === baseName);
			if (generalDef) {
				paramDef = generalDef;
				normNameForGeneral = suffix;
			}
		}
	}

	if (!paramDef) {
		return null;
	}

	let candidateNorms = paramDef.norms;

	// Для общего анализа — отфильтровать norms по имени параметра внутри анализа
	if (normNameForGeneral) {
		const filtered = candidateNorms.filter(
			(n) => n.name === normNameForGeneral || n.parameter === normNameForGeneral
		);
		if (filtered.length > 0) {
			candidateNorms = filtered;
		}
	}

	const bestNorm = pickBestNorm(candidateNorms, patient);
	if (!bestNorm) {
		return null;
	}

	const unit = bestNorm.units ?? paramDef.units ?? null;

	const normalMin =
		typeof bestNorm.normalMin === 'number'
			? bestNorm.normalMin
			: null;
	const normalMax =
		typeof bestNorm.normalMax === 'number'
			? bestNorm.normalMax
			: null;

	let displayName: string | null = null;
	if (normNameForGeneral) {
		displayName = bestNorm.parameter ?? null;
	} else {
		displayName = paramDef.title ?? null;
	}

	return {
		parameter: normNameForGeneral ?? paramDef.name ?? null,
		normalMin,
		normalMax,
		unit,
		displayName,
		description: paramDef.description ?? null,
		reasonsForIncrease: paramDef.reasonsForIncrease ?? null,
		reasonsForDecrease: paramDef.reasonsForDecrease ?? null,
	};
};


