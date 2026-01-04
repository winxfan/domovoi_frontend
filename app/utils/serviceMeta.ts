import services from '@/servicesNames.json';

export type ServiceMeta = {
	service_id: number;
	code: string;
	name: string;
	unit_code: string;
	unit_name: string;
	emoji?: string;
	formula?: string;
	description?: string;
	is_odn?: boolean;
	provider_type?: 'РСО' | 'УК' | string;
};

const metaById: Record<number, ServiceMeta> = Array.isArray(services)
	? services.reduce<Record<number, ServiceMeta>>((acc, item) => {
			if (typeof item.service_id === 'number') acc[item.service_id] = item;
			return acc;
		}, {})
	: {};

export const getServiceMetaById = (serviceId?: number): ServiceMeta | undefined =>
	serviceId ? metaById[serviceId] : undefined;



