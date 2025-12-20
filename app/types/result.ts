export type SummaryStatus = 'ok' | 'warning' | 'error';

export type DonutSlice = {
	label: string;
	value: number;
	color?: string;
};

export type ServiceTableRow = {
	date: string;
	previous: string | number | null;
	current: string | number | null;
	tariff: number | string;
	normative: string | number | null;
	unit: string;
	charged: number;
	expected: number;
	deviation: number;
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
	managementCompany: OrganizationCard;
	resourceSuppliers: OrganizationCard[];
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

