export type SummaryStatus = 'ok' | 'warning' | 'error';

export type ApiJobService = {
	id: string;
	normative: string | null;
	normativeValueInGisZkh: string | null;
	value: string | null;
	prevValue: string | null;
	consumption: string | null;
	scope: string | null;
	amount: string | null;
	recalculationAmount: string | null;
	tariff: string | null;
	tariffValueInGisZkh: string | null;
	utilityServiceCode: string | null;
	utilityServiceId: number | null;
	startDate: string | null;
	endDate: string | null;
	typeCalculation: string | null;
	houseId: string | null;
	apartmentId: string | null;
	organizationId: string | null;
	normativeId: string | null;
	tariffId: string | null;
	normativeStatus: string | null;
	tariffStatus: string | null;
	isOdn: boolean;
	isCalculate: boolean;
};

export type ApiJobUser = {
	id: string;
	username: string;
	avatarId: number | null;
};

export type ApiOrganization = {
	id: string;
	fullName?: string | null;
	shortName?: string | null;
	legalAddress?: string | null;
	actualAddress?: string | null;
	inn?: string | null;
	ogrn?: string | null;
	kpp?: string | null;
	website?: string | null;
	phone?: string | null;
	email?: string | null;
	orgType?: string | null;
	orgSubtype?: string | null;
	administrativeTerritory?: string | null;
	administrativeTerritoryOktmCode?: string | null;
	isSuspicious?: boolean | null;
	suspicionReason?: string | null;
	suspicionScore?: number | null;
	licenseNumber?: string | null;
	licenseIssuedDate?: string | null;
	licenseExpiryDate?: string | null;
	description?: string | null;
	createdAt?: string | null;
	updatedAt?: string | null;
};

export type ApiJob = {
	id: string;
	userId: string | null;
	createdAt: string | null;
	updatedAt: string | null;
	user: ApiJobUser | null;
	receiptId: string | null;
	house: {
		id: string | null;
		address: string | null;
	} | null;
	managementCompany: ApiOrganization | null;
	organizations: ApiOrganization[];
	services: ApiJobService[];
};

export type DonutSlice = {
	label: string;
	value: number;
	color?: string;
};

export type ServiceTableRow = {
	date: string;
	previous?: string | number | null;
	current?: string | number | null;
	tariff: number | string;
	tariffGis?: number | string | null;
	normative: string | number | null;
	normativeGis?: string | number | null;
	unit: string;
	recalculation?: number;
	charged: number;
	expected: number;
	deviation: number;
	typeCalculation?: string | null;
	scope?: string | number | null;
};

export type ServiceBlock = {
	key: string;
	name: string;
	serviceId?: number;
	issuesCount: number;
	overpayment: number;
	provider: string;
	period: string;
	description: string;
	formula: string;
	unitName?: string;
	isOdn?: boolean;
	providerType?: 'РСО' | 'УК' | string;
	emoji?: string;
	rows: ServiceTableRow[];
	reason: string;
	source: string;
};

export type OrganizationCard = {
	name: string;
	resourceType?: string;
	region?: string;
	inn?: string;
	ogrn?: string;
	role?: string;
	status: string;
	contacts?: string;
	comment?: string;
	license?: string;
};

export type AddressResult = {
	id: string;
	label: string;
	period: string;
	summaryStatus: SummaryStatus;
	totalSpent: number;
	potentialOverpayment: number;
	servicesWithIssues: number;
	donut: DonutSlice[];
	services: ServiceBlock[];
	managementCompany?: OrganizationCard | null;
	resourceSuppliers?: OrganizationCard[];
	missingData: string[];
};

export type ResultMock = {
	status: 'processing' | 'ready';
	processingMessage: string;
	addresses: AddressResult[];
};

export type KeyMetric = {
	label: string;
	value: string;
	helper?: string;
};

