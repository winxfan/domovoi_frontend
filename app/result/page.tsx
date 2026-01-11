'use client';

import { useEffect, useMemo, useState } from 'react';
import type { AlertColor } from '@mui/material';
import { Alert, Box, CircularProgress, Container, Snackbar, Stack, Typography } from '@mui/material';
import { useSearchParams } from 'next/navigation';
import ResultHero from '@/components/result/ResultHero';
import ServiceSection from '@/components/result/ServiceSection';
import OrganizationsSection from '@/components/result/OrganizationsSection';
import ActionSummary from '@/components/result/ActionSummary';
import MissingDataSection from '@/components/result/MissingDataSection';
import type {
	AddressResult,
	ApiJob,
	ApiJobService,
	ServiceBlock,
	OrganizationCard,
	ApiOrganization,
} from '@/types/result';
import { getJobWithServices } from '@/utils/api';
import serviceNames from '@/servicesNames.json';
import { formatCurrency } from '@/utils/format';

type ServiceNameItem = {
	service_id: number;
	code: string;
	name: string;
	unit_code: string;
	unit_name: string;
	emoji: string;
	formula: string;
	description: string;
	is_odn: boolean;
	provider_type: string;
};

const parseNumber = (value: string | number | null | undefined): number | null => {
	if (value === null || value === undefined) return null;
	const num = typeof value === 'number' ? value : Number(String(value).replace(/\s+/g, '').replace(',', '.'));
	return Number.isFinite(num) ? num : null;
};

const CalculationType = {
	CU_STANDARDS: 'cu standards',
	PU_INDICATIONS: 'pu indications',
	AVERAGE_MONTHLY: 'average monthly consumption',
	OPU_INDICATIONS: 'opu indications',
	STANDARDS_NO_COEF: 'standards without coef',
} as const;

const calculateShouldBe = (svc: ApiJobService): number => {
	const tariffGis = parseNumber(svc.tariffValueInGisZkh) ?? 0;
	const normativeGis = parseNumber(svc.normativeValueInGisZkh) ?? parseNumber(svc.normative) ?? 0;
	const consumed = parseNumber(svc.scope ?? svc.consumption) ?? 0;
	const recalculation = parseNumber(svc.recalculationAmount) ?? 0;

	const type = (svc.typeCalculation || '').toLowerCase();
	let shouldBe = 0;

	switch (type) {
		case CalculationType.PU_INDICATIONS:
		case CalculationType.OPU_INDICATIONS: {
			shouldBe = consumed * tariffGis;
			break;
		}
		case CalculationType.CU_STANDARDS:
		case CalculationType.STANDARDS_NO_COEF:
		case CalculationType.AVERAGE_MONTHLY:
		default: {
			shouldBe = type === CalculationType.CU_STANDARDS || type === CalculationType.STANDARDS_NO_COEF ? normativeGis * tariffGis : consumed * tariffGis;
			break;
		}
	}

	return shouldBe + recalculation;
};

const formatDate = (value: string | null | undefined) => {
	if (!value) return '—';
	try {
		return new Date(value).toLocaleDateString('ru-RU');
	} catch {
		return value;
	}
};

function buildServiceBlock(svcGroup: ApiJobService[], meta?: ServiceNameItem, isOdnOverride?: boolean): ServiceBlock {
	const first = svcGroup[0];
	const period = `${formatDate(first.startDate)} — ${formatDate(first.endDate)}`;
	const rows = svcGroup.map<ServiceBlock['rows'][number]>((svc) => {
		const charged = parseNumber(svc.amount) ?? 0;
		const expected = calculateShouldBe(svc);
		const deviation = charged - expected;
		const recalculation = parseNumber(svc.recalculationAmount) ?? undefined;
		const scope = svc.scope ?? svc.consumption ?? null;

		return {
			date: `${formatDate(svc.startDate)} — ${formatDate(svc.endDate)}`,
			previous: svc.prevValue,
			current: svc.value,
			tariff: svc.tariff ?? meta?.formula ?? '—',
			tariffGis: svc.tariffValueInGisZkh ?? null,
			normative: svc.normative ?? null,
			normativeGis: svc.normativeValueInGisZkh ?? null,
			unit: meta?.unit_name ?? 'ед.',
			recalculation,
			scope,
			charged,
			expected,
			deviation,
			typeCalculation: svc.typeCalculation ?? null,
		};
	});

	const overpayment = rows.reduce((acc, row) => acc + (row.deviation > 0 ? row.deviation : 0), 0);

	const issuesCount = svcGroup.reduce((acc, svc) => {
		const hasIssue =
			(svc.normativeStatus && svc.normativeStatus !== 'matched') ||
			(svc.tariffStatus && svc.tariffStatus !== 'matched') ||
			overpayment > 0;
		return acc + (hasIssue ? 1 : 0);
	}, 0);

	const providerType = meta?.provider_type ?? 'РСО';
	const isOdn = typeof isOdnOverride === 'boolean' ? isOdnOverride : meta?.is_odn;

	return {
		key: meta?.code ?? first.utilityServiceCode ?? `service-${meta?.service_id ?? '0'}`,
		name: `${meta?.name ?? first.utilityServiceCode ?? 'Услуга'}${isOdn ? ' (ОДН)' : ''}`,
		serviceId: meta?.service_id ?? first.utilityServiceId ?? undefined,
		issuesCount,
		overpayment,
		provider: providerType === 'УК' ? 'Управляющая компания' : 'Ресурсоснабжающая организация',
		period,
		description: meta?.description ?? 'Описание услуги отсутствует',
		formula: meta?.formula ?? 'По данным квитанции',
		unitName: meta?.unit_name,
		isOdn: isOdn,
		providerType,
		emoji: meta?.emoji,
		rows,
		reason:
			first.normativeStatus && first.normativeStatus !== 'matched'
				? `Норматив: ${first.normativeStatus}`
				: first.tariffStatus && first.tariffStatus !== 'matched'
					? `Тариф: ${first.tariffStatus}`
					: 'Отклонение в начислениях',
		source: 'ГИС ЖКХ',
	};
}

export default function ResultPage() {
	const searchParams = useSearchParams();
	const [jobData, setJobData] = useState<ApiJob | null>(null);
	const [jobError, setJobError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: AlertColor }>({
		open: false,
		message: '',
		severity: 'info',
	});
	const [selectedAddressId, setSelectedAddressId] = useState<string>('');

	const serviceNamesMap = useMemo(() => {
		return new Map<number, ServiceNameItem>(serviceNames.map((s) => [s.service_id, s as ServiceNameItem]));
	}, []);

	const addressData: AddressResult | null = useMemo(() => {
		if (!jobData) return null;
		const addressLabel = jobData.house?.address || `Задача ${jobData.id.slice(0, 8)}`;
		const groups: Record<string, { list: ApiJobService[]; serviceId: number; isOdn: boolean }> = {};
		jobData.services.forEach((svc) => {
			const serviceId = svc.utilityServiceId ?? 0;
			const isOdn = Boolean(svc.isOdn);
			const key = `${serviceId}-${isOdn ? 'odn' : 'main'}`;
			if (!groups[key]) groups[key] = { list: [], serviceId, isOdn };
			groups[key].list.push(svc);
		});

		const services: ServiceBlock[] = Object.values(groups).map(({ serviceId, list, isOdn }) => {
			const meta = serviceNamesMap.get(serviceId) || serviceNamesMap.get(0);
			return buildServiceBlock(list, meta, isOdn);
		});

		const totalSpent = services.reduce((acc, svc) => acc + svc.rows.reduce((rAcc, row) => rAcc + row.charged, 0), 0);
		const potentialOverpayment = services.reduce((acc, svc) => acc + svc.overpayment, 0);
		const servicesWithIssues = services.filter((s) => s.issuesCount > 0 || s.overpayment > 0).length;
		const fallbackPalette = [
			'#7B6BFF',
			'#2CE7FF',
			'#355CFF',
			'#FF8F8F',
			'#6BFF8A',
			'#2E2E65',
			'#FFB347',
			'#00C49F',
			'#FF6B6B',
			'#4ECDC4',
		];

		const donut = services.map((svc, idx) => ({
			label: svc.name,
			value: svc.rows.reduce((rAcc, row) => rAcc + row.charged, 0),
			color: fallbackPalette[idx % fallbackPalette.length],
		}));

		const summaryStatus: AddressResult['summaryStatus'] =
			servicesWithIssues === 0 ? 'ok' : potentialOverpayment > 0 ? 'warning' : 'warning';

		const period = `${formatDate(jobData.createdAt)} — ${formatDate(jobData.updatedAt)}`;

		const mapOrg = (org: ApiOrganization, role?: string): OrganizationCard => ({
			name: org.shortName || org.fullName || 'Организация',
			resourceType: role,
			region: org.administrativeTerritory || org.actualAddress || org.legalAddress || '—',
			inn: org.inn || undefined,
			ogrn: org.ogrn || undefined,
			role,
			status: org.isSuspicious ? 'Есть риски' : 'Ок',
			contacts: org.phone || org.email || org.website || undefined,
			comment: org.suspicionReason || undefined,
			license: org.licenseNumber || undefined,
		});

		const managementCompany: OrganizationCard | null = jobData.managementCompany
			? mapOrg(jobData.managementCompany, 'УК')
			: null;

		const orgMap: Record<string, ApiOrganization> = {};
		jobData.organizations?.forEach((org) => {
			orgMap[org.id] = org;
		});

		const resourceSuppliers: OrganizationCard[] =
			jobData.services
				.map((svc) => {
					const org = svc.organizationId ? orgMap[svc.organizationId] : undefined;
					const meta = svc.utilityServiceId ? serviceNamesMap.get(svc.utilityServiceId) : undefined;
					if (!org) return undefined;
					return mapOrg(org, meta?.provider_type ?? 'РСО');
				})
				.filter(Boolean) as OrganizationCard[];

		return {
			id: jobData.id,
			label: addressLabel,
			period,
			summaryStatus,
			totalSpent,
			potentialOverpayment,
			servicesWithIssues,
			donut,
			services,
			managementCompany,
			resourceSuppliers,
			missingData: [],
		};
	}, [jobData, serviceNamesMap]);

	useEffect(() => {
		const jobId = searchParams.get('jobId');
		if (!jobId) {
			setJobError('Не передан jobId в запросе');
			return;
		}

		let isMounted = true;
		setLoading(true);
		(async () => {
			try {
				const data = await getJobWithServices(jobId);
				if (isMounted) {
					setJobData(data);
					setSelectedAddressId(data.id);
					setJobError(null);
					setSnackbar({ open: true, message: 'Данные задачи загружены', severity: 'info' });
				}
			} catch (error) {
				if (isMounted) {
					console.error('[ResultPage] failed to load job', error);
					setJobError('Не удалось загрузить данные задачи');
					setJobData(null);
					setSnackbar({ open: true, message: 'Не удалось загрузить задачу', severity: 'error' });
				}
			} finally {
				if (isMounted) setLoading(false);
			}
		})();

		return () => {
			isMounted = false;
		};
	}, [searchParams]);

	const handleAction = (message: string) => {
		setSnackbar({ open: true, message, severity: 'info' });
	};

	const handleCloseSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));

	if (loading) {
		return (
			<Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
				<Stack spacing={2} alignItems="center">
					<CircularProgress />
					<Typography color="text.secondary" sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }}>Загружаем результаты…</Typography>
				</Stack>
			</Container>
		);
	}

	if (jobError || !jobData || !addressData) {
		return (
			<Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
				<Alert severity="error" sx={{ borderRadius: 2 }}>
					{jobError || 'Нет данных по задаче'}
				</Alert>
			</Container>
		);
	}

	return (
		<>
			<Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
				<Stack spacing={{ xs: 3, md: 4 }}>
					<Stack spacing={1}>
						<Typography variant="h4" sx={{ fontWeight: 800, fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' } }}>
							Структура расходов по ЖКХ
						</Typography>
					</Stack>

					<ResultHero
						address={addressData}
						addressesCount={1}
						addresses={[{ id: addressData.id, label: addressData.label }]}
						selectedAddressId={selectedAddressId || addressData.id}
						onChangeAddress={setSelectedAddressId}
					/>

					<Stack spacing={{ xs: 2, md: 3 }}>
						<Typography variant="h5" sx={{ fontWeight: 800, fontSize: { xs: '1.25rem', md: '1.5rem' } }}>
							Услуги и начисления
						</Typography>
						<Box display="grid" gap={{ xs: 2, md: 2.5 }}>
							{addressData.services
								.slice()
								.sort((a, b) => Number(a.isOdn) - Number(b.isOdn))
								.map((service) => (
								<ServiceSection key={service.key} service={service} />
							))}
						</Box>
					</Stack>

					<ActionSummary
						overpayment={addressData.potentialOverpayment}
						period={addressData.period}
						address={addressData.label}
						onAction={handleAction}
						reason={addressData.services.find((s) => s.overpayment > 0)?.reason}
					/>

					<OrganizationsSection
						managementCompany={addressData.managementCompany}
						resourceSuppliers={addressData.resourceSuppliers}
					/>
					<MissingDataSection items={addressData.missingData} />

					<Alert severity="info" variant="outlined" sx={{ borderRadius: 2, fontSize: { xs: '0.875rem', md: '1rem' } }}>
						Данные основаны на открытых источниках (ГИС ЖКХ). Информация носит справочный характер и не является
						юридической консультацией.
					</Alert>
				</Stack>
			</Container>

			<Snackbar
				open={snackbar.open}
				autoHideDuration={3500}
				onClose={handleCloseSnackbar}
				anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
			>
				<Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%', borderRadius: 1 }}>
					{snackbar.message}
				</Alert>
			</Snackbar>
		</>
	);
}